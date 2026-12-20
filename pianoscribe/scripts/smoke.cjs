// End-to-end check: synthesises a short two-hand piece, feeds it to the built
// app twice — as a fake microphone and as an uploaded file — and compares the
// notes the app wrote against the ones that were played.
//
//   bun run build && node scripts/smoke.cjs [screenshot-dir]
//
// Needs Playwright's Chromium. The tones are synthetic (decaying harmonics),
// so this checks the plumbing and the notation, not accuracy on a real piano.
const { chromium } = require('playwright')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const { BPM, PIECE, synthWav } = require('./piece.cjs')

function compare(label, got, exact = true) {
  const want = PIECE.map(([, , p]) => p).sort((a, b) => a - b)
  const pitches = got.notes.map((n) => n.pitch).sort((a, b) => a - b)
  const missing = [...want]
  const extra = []
  for (const p of pitches) {
    const i = missing.indexOf(p)
    if (i === -1) extra.push(p)
    else missing.splice(i, 1)
  }
  console.log(`\n== ${label}: ${pitches.length} notes heard, ${want.length} played; missing [${missing}] extra [${extra}]`)
  console.log(`   tempo ${got.sheet.bpm} (played ${BPM}), key ${got.sheet.key}, ${got.sheet.measures} bars`)
  console.log(got.sheet.abc.split('\n').slice(9).map((l) => `   ${l}`).join('\n'))
  return missing.length === 0 && (extra.length === 0 || !exact) && got.sheet.measures === 4 && Math.abs(got.sheet.bpm - BPM) <= 2
}

;(async () => {
  const shots = process.argv[2]
  const wav = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'pianoscribe-')), 'piece.wav')
  const seconds = synthWav(wav)
  const server = { kill() {} }
  const URL_ = 'file://' + path.resolve(__dirname, '../dist/index.html')
  let ok = true
  let browser
  try {
        browser = await chromium.launch({
      args: [
        '--use-fake-ui-for-media-stream',
        '--use-fake-device-for-media-stream',
        `--use-file-for-fake-audio-capture=${wav}%noloop`,
      ],
    })
    const read = (page) =>
      page.evaluate(() => ({ notes: window.pianoscribe.notes(), sheet: window.pianoscribe.sheet() }))

    // 1. live, through the microphone path
    let page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    page.on('pageerror', (e) => { ok = false; console.log('page error:', e.message) })
    await page.goto(URL_)
    await page.click('#record')
    await page.waitForFunction(() => document.getElementById('status').textContent.startsWith('Listening'), null, { timeout: 30000 })
    // The score must start appearing while the music is still playing.
    const t0 = Date.now()
    await page.waitForFunction(() => window.pianoscribe.notes().length > 0, null, { timeout: seconds * 1000 })
    const midway = await read(page)
    console.log(`live: ${midway.notes.length} notes on the page ${((Date.now() - t0) / 1000).toFixed(1)}s in, still listening`)
    await page.waitForTimeout(seconds * 1000 - (Date.now() - t0) + 1500)
    await page.click('#record')
    await page.waitForFunction(() => /^(Done|Nothing)/.test(document.getElementById('status').textContent), null, { timeout: 30000 })
    // Not exact: Chromium's fake microphone drops the odd 10 ms buffer when the
    // machine is busy (measured here: a run of 189 zero samples in each run
    // that had extras, none in the clean ones), and a held note is heard
    // again after the gap. The file pass below has no such excuse.
    ok = compare('microphone', await read(page), false) && ok
    if (shots) await page.screenshot({ path: path.join(shots, 'live.png'), fullPage: true })
    await page.close()

    // 2. from a file
    page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    page.on('pageerror', (e) => { ok = false; console.log('page error:', e.message) })
    await page.goto(URL_)
    await page.setInputFiles('#file', wav)
    await page.waitForFunction(() => /^(Done|Nothing|Could)/.test(document.getElementById('status').textContent), null, { timeout: 60000 })
    ok = compare('file', await read(page)) && ok
    if (shots) await page.screenshot({ path: path.join(shots, 'file.png'), fullPage: true })
  } finally {
    await browser?.close()
    server.kill()
  }
  console.log(ok ? '\nsmoke: ok' : '\nsmoke: FAILED')
  process.exit(ok ? 0 : 1)
})()
