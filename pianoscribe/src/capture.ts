// Audio in: microphone, system / tab audio, or a file — always delivered as
// mono Float32 samples at the model's 22 050 Hz.

export const SAMPLE_RATE = 22050

export type Source = 'mic' | 'system'

export interface Capture {
  stop(): void
}

const WORKLET = `
class Tap extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buf = new Float32Array(2048)
    this.n = 0
  }
  process(inputs) {
    const input = inputs[0]
    if (!input || input.length === 0) return true
    const len = input[0].length
    for (let i = 0; i < len; i++) {
      let s = 0
      for (let c = 0; c < input.length; c++) s += input[c][i]
      this.buf[this.n++] = s / input.length
      if (this.n === this.buf.length) {
        this.port.postMessage(this.buf)
        this.buf = new Float32Array(2048)
        this.n = 0
      }
    }
    return true
  }
}
registerProcessor('tap', Tap)
`

/** Streaming linear-interpolation resampler (input is low-passed upstream). */
class Resampler {
  private pos = 0
  private last = 0

  constructor(private ratio: number) {}

  process(input: Float32Array): Float32Array {
    const out = new Float32Array(Math.ceil((input.length - this.pos) / this.ratio) + 1)
    let n = 0
    let pos = this.pos
    while (pos < input.length) {
      const i = Math.floor(pos)
      const a = i === 0 ? this.last : input[i - 1]
      out[n++] = a + (input[i] - a) * (pos - i)
      pos += this.ratio
    }
    this.pos = pos - input.length
    this.last = input[input.length - 1]
    return out.subarray(0, n)
  }
}

// A system / tab audio share, kept between listens: the browser shows its
// picker on every getDisplayMedia call and never remembers the answer.
let shared: MediaStream | null = null

/**
 * Whether this browser can share system / tab audio. Firefox and Safari do have
 * getDisplayMedia, but their shares never carry sound; only browsers that can
 * share sound know the constraint about playing it locally.
 */
export function canShareAudio(): boolean {
  const media = navigator.mediaDevices
  return !!media?.getDisplayMedia && 'suppressLocalAudioPlayback' in media.getSupportedConstraints()
}

/** End the system / tab audio share kept for the next listen, if any. */
export function endSharing() {
  for (const t of shared?.getTracks() ?? []) t.stop()
  shared = null
}

/** Give a stream back: a microphone is closed, a share is kept for next time. */
export function releaseStream(stream: MediaStream) {
  if (stream === shared) return
  for (const t of stream.getTracks()) t.stop()
}

/**
 * Ask for the audio. Call it straight from the click: a screen share is only
 * offered while the browser still counts the click as recent.
 */
export async function openStream(source: Source): Promise<MediaStream> {
  const raw = { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
  if (source === 'mic') {
    return navigator.mediaDevices.getUserMedia({ audio: raw })
  }
  if (shared?.getAudioTracks().some((t) => t.readyState === 'live')) return shared
  endSharing()
  if (!canShareAudio()) {
    throw new Error('This browser cannot share system audio. Use Chrome, Edge or Brave on a computer.')
  }
  // Browsers only hand out system / tab audio alongside a screen share.
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: true,
    audio: { ...raw, suppressLocalAudioPlayback: false },
    systemAudio: 'include',
  } as DisplayMediaStreamOptions)
  if (stream.getAudioTracks().length === 0) {
    for (const t of stream.getTracks()) t.stop()
    throw new Error(
      'No audio was shared. Pick a browser tab (or, on Windows, the whole screen) and tick “Share audio”.',
    )
  }
  shared = stream
  return stream
}

export async function startCapture(
  stream: MediaStream,
  onSamples: (samples: Float32Array) => void,
  onEnded: () => void,
): Promise<Capture> {
  try {
    return await wire(stream, onSamples, onEnded)
  } catch (err) {
    releaseStream(stream)
    throw err
  }
}

async function wire(
  stream: MediaStream,
  onSamples: (samples: Float32Array) => void,
  onEnded: () => void,
): Promise<Capture> {

  // Ask for a context at the model's rate so the browser resamples; Firefox
  // refuses to connect a stream to such a context, so fall back to our own.
  let ctx = new AudioContext({ sampleRate: SAMPLE_RATE })
  let src: MediaStreamAudioSourceNode
  try {
    src = ctx.createMediaStreamSource(stream)
  } catch {
    await ctx.close()
    ctx = new AudioContext()
    src = ctx.createMediaStreamSource(stream)
  }
  await ctx.resume()

  // An AudioWorklet where the browser will load one; a page opened straight
  // from disk (file://) may not, so fall back to the older script node.
  let tap: AudioNode
  let onChunk: (chunk: Float32Array) => void = () => {}
  try {
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }))
    await ctx.audioWorklet.addModule(url)
    URL.revokeObjectURL(url)
    const node = new AudioWorkletNode(ctx, 'tap', { numberOfOutputs: 1 })
    node.port.onmessage = (e: MessageEvent<Float32Array>) => onChunk(e.data)
    tap = node
  } catch {
    const node = ctx.createScriptProcessor(4096, 2, 1)
    node.onaudioprocess = (e) => {
      const input = e.inputBuffer
      const mono = new Float32Array(input.length)
      for (let c = 0; c < input.numberOfChannels; c++) {
        const data = input.getChannelData(c)
        for (let i = 0; i < mono.length; i++) mono[i] += data[i] / input.numberOfChannels
      }
      onChunk(mono)
    }
    tap = node
  }

  let head: AudioNode = src
  let resampler: Resampler | null = null
  if (ctx.sampleRate !== SAMPLE_RATE) {
    resampler = new Resampler(ctx.sampleRate / SAMPLE_RATE)
    for (let i = 0; i < 2; i++) {
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = Math.min(9500, ctx.sampleRate / 2.2)
      head.connect(lp)
      head = lp
    }
  }
  head.connect(tap)
  // Keep the graph pulled without playing the input back.
  const mute = ctx.createGain()
  mute.gain.value = 0
  tap.connect(mute).connect(ctx.destination)

  onChunk = (chunk) => onSamples(resampler ? resampler.process(chunk) : chunk)

  let stopped = false
  const stop = () => {
    if (stopped) return
    stopped = true
    onChunk = () => {}
    releaseStream(stream)
    void ctx.close()
  }
  for (const track of stream.getAudioTracks()) {
    track.addEventListener('ended', () => {
      if (!stopped) onEnded()
    })
  }
  return { stop }
}

/** Decode an audio file to mono samples at the model's rate. */
export async function decodeFile(file: File): Promise<Float32Array> {
  const ctx = new AudioContext()
  try {
    const decoded = await ctx.decodeAudioData(await file.arrayBuffer())
    const offline = new OfflineAudioContext(
      1,
      Math.ceil(decoded.duration * SAMPLE_RATE),
      SAMPLE_RATE,
    )
    const node = offline.createBufferSource()
    node.buffer = decoded
    node.connect(offline.destination)
    node.start()
    return (await offline.startRendering()).getChannelData(0)
  } finally {
    void ctx.close()
  }
}
