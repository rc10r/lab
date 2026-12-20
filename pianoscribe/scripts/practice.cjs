// End-to-end check of Play and Practice on the built single file.
//
//   bun run build && node scripts/practice.cjs [screenshot-dir]
//
// The sheet comes from the test piece as a file. Then, per case, a fake
// microphone plays a performance of it and the verdicts are compared with
// what was actually played.
const { chromium } = require('playwright')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { PIECE, synthWav } = require('./piece.cjs')

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pianoscribe-'))
const sheetWav = path.join(dir, 'piece.wav')
const seconds = synthWav(sheetWav)
const URL_ = 'file://' + path.resolve(__dirname, '../dist/index.html')
const shots = process.argv[2]

// A performance with three slips: the 2nd right-hand note (D5, beat 1) played
// as D♭5, the F3 of bar 2 left out, and the G5 of bar 2 played as A♭5.
const SLIPS = PIECE.filter(([beat, , midi]) => !(beat === 4 && midi === 53)).map(([beat, beats, midi]) =>
  beat === 1 && midi === 74 ? [beat, beats, 73] : beat === 4 && midi === 79 ? [beat, beats, 80] : [beat, beats, midi],
)

async function run(label, performance, expect) {
  const wav = path.join(dir, `${label}.wav`)
  synthWav(wav, performance)
  const browser = await chromium.launch({
    args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${wav}%noloop`],
  })
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(URL_)
  await page.setInputFiles('#file', sheetWav)
  await page.waitForFunction(() => /^Done/.test(document.getElementById('status').textContent), null, { timeout: 60000 })
  const events = await page.evaluate(() => window.pianoscribe.sheet().events)

  let lit = null
  if (label === 'perfect') {
    // Play: notes light up while they sound, and nothing stays lit afterwards.
    await page.click('#play')
    await page.waitForFunction(() => window.pianoscribe.marks().includes('now'), null, { timeout: 5000 })
    lit = await page.evaluate(() => window.pianoscribe.marks().filter((m) => m === 'now').length)
    if (shots) await page.screenshot({ path: path.join(shots, 'play.png') })
    await page.click('#play')
    const left = await page.evaluate(() => window.pianoscribe.marks().filter(Boolean).length)
    console.log(`play: ${lit} symbols lit while sounding, ${left} left lit after Stop`)
    if (!lit || left) errors.push('playback highlighting')
  }

  await page.click('#practice')
  await page.waitForFunction(() => document.getElementById('status').textContent.startsWith('Practising'), null, { timeout: 30000 })
  await page.waitForTimeout(3000)
  if (shots) await page.screenshot({ path: path.join(shots, `practice-${label}-mid.png`) })
  // Analysis is slower than real time without a GPU: allow the backlog to clear.
  await page.waitForFunction(() => /^(Finished|Stopped)/.test(document.getElementById('status').textContent), null, { timeout: seconds * 4000 }).catch(() => {})
  const status = await page.textContent('#status')
  const marks = await page.evaluate(() => window.pianoscribe.marks())
  if (shots) await page.screenshot({ path: path.join(shots, `practice-${label}.png`) })
  await browser.close()

  const missed = events.map((e, i) => (marks[i] === 'miss' ? `${e.pitches.join('+')}@${e.q / 4}` : null)).filter(Boolean)
  const ok = marks.filter((m) => m === 'ok').length
  console.log(`${label}: ${status}\n   ${ok} of ${events.length} green; red: [${missed.join(', ')}]; page errors: ${JSON.stringify(errors)}`)
  const pass = errors.length === 0 && /^Finished/.test(status) && JSON.stringify(missed) === JSON.stringify(expect.missed) && expect.wrong(status)
  console.log(pass ? '   ok' : '   FAILED')
  return pass
}

;(async () => {
  let ok = await run('perfect', PIECE, { missed: [], wrong: (s) => / 0 wrong keys/.test(s) })
  ok = (await run('slips', SLIPS, { missed: ['74@1', '79@4', '53@4'], wrong: (s) => !/ 0 wrong keys/.test(s) })) && ok
  console.log(ok ? '\npractice: ok' : '\npractice: FAILED')
  process.exit(ok ? 0 : 1)
})()
