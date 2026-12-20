import abcjs from 'abcjs'
import { canShareAudio, type Capture, decodeFile, endSharing, openStream, releaseStream, type Source, startCapture } from './capture'
import { Follower } from './follow'
import { KEY_NAMES, type Note, type Sheet, toSheet } from './notation'
import { Piano } from './piano'
import { alignTake, mergeTakes } from './takes'
import { type Instrument, LiveDetector, loadModel, Transcriber } from './transcriber'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T

const el = {
  source: $<HTMLSelectElement>('source'),
  record: $<HTMLButtonElement>('record'),
  take: $<HTMLButtonElement>('take'),
  instrument: $<HTMLSelectElement>('instrument'),
  splitLabel: $('split-label'),
  file: $<HTMLInputElement>('file'),
  level: $('level'),
  status: $('status'),
  play: $<HTMLButtonElement>('play'),
  practice: $<HTMLButtonElement>('practice'),
  framed: $('framed'),
  print: $<HTMLButtonElement>('print'),
  clear: $<HTMLButtonElement>('clear'),
  title: $<HTMLInputElement>('title'),
  bpm: $<HTMLInputElement>('bpm'),
  meter: $<HTMLSelectElement>('meter'),
  key: $<HTMLSelectElement>('key'),
  grid: $<HTMLSelectElement>('grid'),
  split: $<HTMLSelectElement>('split'),
  sensitivity: $<HTMLInputElement>('sensitivity'),
  empty: $('empty'),
  sheet: $('sheet'),
}

// One transcriber per take of the piece; the first take sets the clock.
let takes: Transcriber[] = []
// The one audio is going into right now, and whether it is an extra take.
let recording: Transcriber | null = null
let adding = false
let capture: Capture | null = null
let notes: Note[] = []
let sheet: Sheet | null = null
let busy = false

// Inside Claude's viewer the page is a sandboxed frame: no microphone, no
// screen capture, no printing. Offer only what works there.
const policy = (document as any).featurePolicy
const framed = window.self !== window.top || policy?.allowsFeature?.('microphone') === false
if (framed) {
  for (const n of [el.source, el.record, el.take, el.level.parentElement!, el.practice, el.print]) n.hidden = true
}

// Without sound in its screen shares, a browser would ask for permission on
// every Listen and never have anything to listen to.
if (!canShareAudio()) {
  const option = el.source.querySelector<HTMLOptionElement>('option[value="system"]')!
  option.disabled = true
  option.textContent += ' (needs Chrome, Edge or Brave)'
  if (el.source.value === 'system') el.source.value = 'mic'
}

// --- settings ---------------------------------------------------------------

el.key.append(new Option('auto', ''))
KEY_NAMES.slice(1, 14).forEach((name, i) => {
  const k = i - 6
  const sig = k === 0 ? '' : ` (${Math.abs(k)}${k > 0 ? '♯' : '♭'})`
  el.key.append(new Option(`${name} major${sig}`, String(k)))
})
const NOTE_NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']
const noteName = (m: number) => `${NOTE_NAMES[m % 12]}${Math.floor(m / 12) - 1}`
for (let m = 48; m <= 72; m++) {
  const name = noteName(m)
  el.split.append(new Option(m === 60 ? `${name} (middle C)` : name, String(m)))
}
el.split.value = '60'

const instrument = () => el.instrument.value as Instrument

function options() {
  const bpm = Number(el.bpm.value)
  const [num, den] = el.meter.value.split('/').map(Number)
  return {
    bpm: bpm >= 30 && bpm <= 240 ? bpm : null,
    meter: [num, den] as [number, number],
    grid: Number(el.grid.value) as 1 | 2,
    split: Number(el.split.value),
    key: el.key.value === '' ? null : Number(el.key.value),
    title: el.title.value.trim(),
    staves: (instrument() === 'flute' ? 1 : 2) as 1 | 2,
  }
}

// --- rendering --------------------------------------------------------------

function setStatus(text: string) {
  el.status.textContent = text
}

// Drawn symbols of each score event (a tied note has several), for highlighting.
let drawn: Element[][] = []

function mark(event: number, state: string) {
  for (const node of drawn[event] ?? []) {
    node.classList.remove('now', 'ok', 'miss', 'oops')
    if (state) node.classList.add(state)
  }
}

function reveal(event: number) {
  const node = drawn[event]?.[0]
  if (!node) return
  const box = node.getBoundingClientRect()
  if (box.top < 140 || box.bottom > window.innerHeight - 60) {
    window.scrollTo({ top: window.scrollY + box.top - window.innerHeight / 3, behavior: 'smooth' })
  }
}

function render(follow = false) {
  // A redraw replaces the symbols a playback or a practice run is painting.
  stopPlayback()
  stopPractice()
  drawn = []
  const has = notes.length > 0
  el.empty.hidden = has || framed
  el.framed.hidden = has || !framed
  // Shown before it is measured: a hidden box has no width to lay out in.
  el.sheet.hidden = !has
  for (const b of [el.play, el.practice, el.print]) b.disabled = !has
  el.take.disabled = !has || !!capture
  el.clear.disabled = !has && !takes.length && !recording
  if (!has) {
    sheet = null
    el.sheet.replaceChildren()
    return
  }
  sheet = toSheet(notes, options())
  const width = Math.max(320, el.sheet.clientWidth - 40)
  const [tune] = abcjs.renderAbc(el.sheet, sheet.abc, {
    staffwidth: width,
    wrap: { minSpacing: 1.6, maxSpacing: 2.6, preferredMeasuresPerLine: 4 },
    paddingbottom: 20,
  })
  // abcjs keeps notes and rests in written order per staff; ours is the same order.
  drawn = sheet.events.map(() => [])
  sheet.symbols.forEach((ids, staff) => {
    const symbols = tune.lines.flatMap((line: any) =>
      (line.staff?.[staff]?.voices?.[0] ?? []).filter((e: any) => e.el_type === 'note'),
    )
    if (symbols.length !== ids.length) return
    symbols.forEach((symbol: any, i: number) => {
      if (ids[i] >= 0) drawn[ids[i]].push(...(symbol.abselem?.elemset ?? []))
    })
  })
  el.bpm.placeholder = `auto (${sheet.bpm})`
  if (follow) window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
}

function refreshNotes(follow = false) {
  const heard = takes.map((t) => t.notes(Number(el.sensitivity.value), instrument()))
  notes = mergeTakes(heard)
  render(follow)
}

for (const input of [el.title, el.bpm, el.meter, el.key, el.grid, el.split]) {
  input.addEventListener('change', () => render())
}
el.sensitivity.addEventListener('change', () => refreshNotes())
el.instrument.addEventListener('change', () => {
  el.splitLabel.hidden = instrument() === 'flute'
  refreshNotes()
})
let resizeTimer = 0
let lastWidth = window.innerWidth
window.addEventListener('resize', () => {
  // Phones resize on every scroll as the address bar hides; only the width matters.
  if (window.innerWidth === lastWidth) return
  lastWidth = window.innerWidth
  clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(() => render(), 200)
})

// A share is kept between listens; picking another source gives it up.
el.source.addEventListener('change', () => endSharing())

// Load the model while the page is being read, so the first Listen is prompt.
setTimeout(() => void loadModel().catch(() => {}), 500)

// --- listening --------------------------------------------------------------

function describe(): string {
  const n = notes.length
  const many = takes.length > 1 ? ` · ${takes.length} takes` : ''
  return `${n} note${n === 1 ? '' : 's'}${sheet ? ` · ${sheet.measures} bars · ♩=${sheet.bpm}` : ''}${many}`
}

function setRecording(on: boolean) {
  el.record.textContent = on ? 'Stop' : 'Listen'
  el.record.classList.toggle('on', on)
  el.source.disabled = on
  el.file.disabled = on
  el.take.disabled = on || !notes.length
  if (!on) el.level.style.width = '0'
}

/**
 * The model and the audio. A microphone is opened last, so nothing played is
 * lost while the model loads; a screen share has to be asked for straight
 * from the click, which the browser forgets while a model loads for seconds.
 */
async function prepare() {
  const source = el.source.value as Source
  if (source === 'mic') {
    setStatus('Loading the transcription model…')
    const model = await loadModel()
    setStatus('Waiting for permission…')
    return { model, stream: await openStream(source) }
  }
  setStatus('Waiting for permission…')
  const opening = openStream(source)
  try {
    const stream = await opening
    setStatus('Loading the transcription model…')
    return { model: await loadModel(), stream }
  } catch (err) {
    void opening.then(releaseStream, () => {})
    throw err
  }
}

/** Listen. With `extra`, to another take of the piece already on the sheet. */
async function start(extra = false) {
  busy = true
  el.record.disabled = true
  try {
    const { model, stream } = await prepare()
    const t = new Transcriber(model)
    let pumping = false
    capture = await startCapture(
      stream,
      (samples) => {
        t.push(samples)
        el.level.style.width = `${Math.min(100, Math.sqrt(t.level) * 100)}%`
        if (t.ready && !pumping) {
          pumping = true
          // Refresh after every window, not once the backlog is empty: on a
          // machine that analyses slower than real time it never is.
          const onWindow = () => {
            if (recording !== t || !capture) return
            if (extra) {
              // The sheet stays as it is until the take is over and can be lined up.
              const n = t.notes(Number(el.sensitivity.value), instrument()).length
              setStatus(`Take ${takes.length + 1}: listening… ${n} note${n === 1 ? '' : 's'} heard`)
              return
            }
            refreshNotes(true)
            setStatus(`Listening… ${describe()}`)
          }
          void t.process(false, onWindow).then(() => {
            pumping = false
          })
        }
      },
      () => void stop(),
    )
    recording = t
    adding = extra
    if (!extra) {
      takes = [t]
      notes = []
      render()
    } else {
      stopPlayback()
      stopPractice()
    }
    setRecording(true)
    setStatus(extra ? `Take ${takes.length + 1}: play the piece again, from the beginning.` : 'Listening… play something.')
  } catch (err) {
    capture = null
    setStatus(explain(err))
  } finally {
    busy = false
    el.record.disabled = false
  }
}

async function stop() {
  const t = recording
  if (!capture || !t) return
  capture.stop()
  capture = null
  recording = null
  el.record.disabled = true
  setStatus('Finishing…')
  await t.process(true)
  el.record.disabled = false
  if (adding) {
    const sensitivity = Number(el.sensitivity.value)
    const before = notes.length
    const fits = alignTake(takes[0].notes(sensitivity, instrument()), t.notes(sensitivity, instrument()))
    if (fits) takes.push(t)
    refreshNotes()
    setRecording(false)
    setStatus(
      fits
        ? `Take ${takes.length} merged — ${describe()} (${before} before).`
        : 'That did not sound like the same piece, so the take was left out.',
    )
    return
  }
  refreshNotes()
  setRecording(false)
  setStatus(notes.length ? `Done — ${describe()}.` : 'Nothing recognisable as notes was heard.')
}

function explain(err: unknown): string {
  const e = err as DOMException
  if (e?.name === 'NotAllowedError') return 'Permission was refused — allow audio access and try again.'
  if (e?.name === 'NotFoundError') return 'No microphone was found.'
  return e?.message || String(err)
}

el.record.addEventListener('click', () => {
  if (busy || practice) return
  void (capture ? stop() : start())
})

el.take.addEventListener('click', () => {
  if (busy || practice || capture || !notes.length) return
  void start(true)
})

el.file.addEventListener('change', async () => {
  const file = el.file.files?.[0]
  el.file.value = ''
  if (!file || busy || capture) return
  busy = true
  el.record.disabled = true
  try {
    setStatus('Loading the transcription model…')
    const model = await loadModel()
    setStatus(`Decoding ${file.name}…`)
    const samples = await decodeFile(file)
    const t = new Transcriber(model)
    takes = [t]
    notes = []
    if (!el.title.value) el.title.value = file.name.replace(/\.[^.]+$/, '')
    t.push(samples)
    await t.process(true, (done, total) => {
      setStatus(`Transcribing… ${Math.round((100 * done) / total)}%`)
      if (done % 8 === 0) refreshNotes()
    })
    refreshNotes()
    setStatus(notes.length ? `Done — ${describe()}.` : 'Nothing recognisable as notes was found.')
  } catch (err) {
    setStatus(`Could not read that file: ${explain(err)}`)
  } finally {
    busy = false
    el.record.disabled = false
  }
})

el.clear.addEventListener('click', () => {
  if (capture) {
    capture.stop()
    capture = null
    setRecording(false)
  }
  stopPlayback()
  stopPractice()
  endSharing()
  takes = []
  recording = null
  notes = []
  render()
  setStatus('Ready.')
})

// --- playing back -------------------------------------------------------------

el.print.addEventListener('click', () => window.print())

let piano: Piano | null = null
let playTimer = 0

function stopPlayback() {
  if (!piano) return
  clearInterval(playTimer)
  piano.close()
  piano = null
  el.play.textContent = 'Play'
  el.play.classList.remove('on')
  sheet?.events.forEach((_, i) => mark(i, ''))
}

// Plays the score as written, lighting each note while it sounds.
function startPlayback() {
  if (!sheet || !sheet.events.length) return
  stopPractice()
  const score = sheet
  const p = new Piano(undefined, instrument())
  piano = p
  const step = 60 / score.bpm / 4
  const order = score.events.map((_, i) => i).sort((a, b) => score.events[a].q - score.events[b].q)
  const t0 = p.ctx.currentTime + 0.15 - score.events[order[0]].q * step
  const end = Math.max(...score.events.map((e) => e.q + e.dur))
  let next = 0
  const lit = new Set<number>()
  el.play.textContent = 'Stop'
  el.play.classList.add('on')
  playTimer = window.setInterval(() => {
    const now = p.ctx.currentTime
    // Hand the synthesiser the next second of notes, no more: a long piece is thousands of nodes.
    while (next < order.length && t0 + score.events[order[next]].q * step < now + 1) {
      const ev = score.events[order[next++]]
      for (const pitch of ev.pitches) p.note(pitch, t0 + ev.q * step, ev.dur * step)
    }
    const pos = (now - t0) / step
    score.events.forEach((ev, i) => {
      const on = pos >= ev.q && pos < ev.q + ev.dur
      if (on === lit.has(i)) return
      mark(i, on ? 'now' : '')
      if (on) {
        lit.add(i)
        reveal(i)
      } else lit.delete(i)
    })
    if (pos > end + 4) stopPlayback()
  }, 40)
}

el.play.addEventListener('click', () => (piano ? stopPlayback() : startPlayback()))

// --- practising ---------------------------------------------------------------

let practice: { capture: Capture; follower: Follower } | null = null

function stopPractice(summary = false) {
  if (!practice) return
  const { follower } = practice
  practice.capture.stop()
  practice = null
  el.practice.textContent = 'Practice'
  el.practice.classList.remove('on')
  el.record.disabled = false
  el.level.style.width = '0'
  for (const e of follower.current) if (!follower.verdicts.has(e)) mark(e, '')
  if (summary) {
    const w = follower.wrong
    setStatus(
      `${follower.done ? 'Finished' : 'Stopped'} — ${follower.right} of ${follower.total} right, ` +
        `${follower.missed} missed, ${w} wrong key${w === 1 ? '' : 's'}.`,
    )
  }
}

function paintPractice(follower: Follower) {
  for (const [event, verdict] of follower.verdicts) mark(event, verdict)
  for (const event of follower.current) mark(event, 'now')
  if (follower.current.length) reveal(follower.current[0])
}

async function startPractice() {
  if (!sheet || busy || capture) return
  stopPlayback()
  const score = sheet
  busy = true
  try {
    const { model, stream } = await prepare()
    const detector = new LiveDetector(model)
    const follower = new Follower(score.events)
    score.events.forEach((_, i) => mark(i, ''))
    const session = await startCapture(
      stream,
      (samples) => {
        detector.push(samples)
        el.level.style.width = `${Math.min(100, Math.sqrt(detector.level) * 100)}%`
        void detector.poll(Number(el.sensitivity.value), instrument()).then((heard) => {
          if (!heard?.length || practice?.follower !== follower) return
          const wrongBefore = follower.wrong
          follower.hear(heard)
          paintPractice(follower)
          const slip =
            follower.wrong > wrongBefore && follower.lastWrong !== null
              ? ` · heard ${noteName(follower.lastWrong)}, not on the sheet here`
              : ''
          setStatus(`Practising… ${follower.right} right, ${follower.missed} missed${slip}`)
          if (follower.done) stopPractice(true)
        })
      },
      () => stopPractice(true),
    )
    practice = { capture: session, follower }
    el.practice.textContent = 'Stop'
    el.practice.classList.add('on')
    el.record.disabled = true
    paintPractice(follower)
    setStatus('Practising… play from the beginning. The blue notes are next.')
  } catch (err) {
    setStatus(explain(err))
  } finally {
    busy = false
  }
}

el.practice.addEventListener('click', () => {
  if (busy) return
  if (practice) stopPractice(true)
  else void startPractice()
})

// For automated checks.
Object.assign(window, {
  pianoscribe: {
    notes: () => notes,
    takes: () => takes.length,
    takeNotes: () => takes.map((t) => t.notes(Number(el.sensitivity.value), instrument())),
    Piano,
    sheet: () => sheet,
    practice: () =>
      practice && { right: practice.follower.right, missed: practice.follower.missed, wrong: practice.follower.wrong },
    marks: () => drawn.map((nodes) => ['now', 'ok', 'miss'].find((c) => nodes[0]?.classList.contains(c)) ?? ''),
  },
})

render()
