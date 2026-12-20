// End-to-end checks of the flute instrument and of refining a sheet with a
// second take, against the built page with synthetic audio.
//
//   bun run build && node scripts/extras.cjs
const { chromium } = require('playwright')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { PIECE, FLUTE, synthWav, synthFlute } = require('./piece.cjs')

const URL_ = 'file://' + path.resolve(__dirname, '../dist/index.html')
const done = (page, re = '^(Done|Nothing|Could)') =>
  page.waitForFunction((r) => new RegExp(r).test(document.getElementById('status').textContent), re, { timeout: 120000 })
const read = (page) => page.evaluate(() => ({ notes: window.pianoscribe.notes(), sheet: window.pianoscribe.sheet(), takes: window.pianoscribe.takes() }))
const sorted = (xs) => [...xs].sort((a, b) => a - b).join(' ')

;(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pianoscribe-'))
  const shots = process.argv[2]
  let ok = true
  const check = (label, pass, detail = '') => {
    console.log(`${pass ? 'ok  ' : 'FAIL'} ${label}${detail ? ' — ' + detail : ''}`)
    ok = ok && pass
  }

  // --- flute ---------------------------------------------------------------
  const flute = path.join(dir, 'flute.wav')
  synthFlute(flute)
  let browser = await chromium.launch()
  let page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  page.on('pageerror', (e) => check('no page error', false, e.message))
  await page.goto(URL_)
  await page.setInputFiles('#file', flute)
  await done(page)
  const asPiano = await read(page)
  console.log(`   (same recording read as a piano: ${asPiano.notes.map((n) => n.pitch).join(' ')})`)
  await page.selectOption('#instrument', 'flute')
  const got = await read(page)
  const want = FLUTE.map(([, , p]) => p).join(' ')
  check('flute: the line as played, in order', got.notes.map((n) => n.pitch).join(' ') === want, got.notes.map((n) => n.pitch).join(' '))
  check('flute: one treble staff', !got.sheet.abc.includes('V:LH') && got.sheet.symbols.length === 1)
  check('flute: hand split hidden', await page.isHidden('#split-label'))
  check('flute: 4 bars at 100', got.sheet.measures === 4 && Math.abs(got.sheet.bpm - 100) <= 2, `${got.sheet.measures} bars, ${got.sheet.bpm}`)
  console.log(got.sheet.abc.split('\n').slice(7).map((l) => `   ${l}`).join('\n'))
  await page.click('#play')
  await page.waitForFunction(() => window.pianoscribe.marks().includes('now'), null, { timeout: 5000 })
  await page.click('#play')
  check('flute: plays back and lights notes', true)
  if (shots) await page.screenshot({ path: path.join(shots, 'flute.png'), fullPage: true })
  await browser.close()

  // --- a second take ---------------------------------------------------------
  // Take 1 (a file) has a wrong key and a ghost; take 2 (the microphone) is the
  // piece played right, slower. The merged sheet should be the piece.
  const flawed = PIECE.map(([b, len, p]) => (b === 1 && p === 74 ? [b, len, 73] : [b, len, p])).concat([[6, 1, 91]])
  const first = path.join(dir, 'take1.wav')
  const second = path.join(dir, 'take2.wav')
  synthWav(first, flawed)
  const seconds = synthWav(second, PIECE, 92)
  for (const [label, mic, expectMerge] of [['second take', second, true], ['unrelated take', flute, false]]) {
    browser = await chromium.launch({
      args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${mic}%noloop`],
    })
    page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    page.on('pageerror', (e) => check('no page error', false, e.message))
    await page.goto(URL_)
    await page.setInputFiles('#file', first)
    await done(page)
    const before = await read(page)
    await page.click('#take')
    await page.waitForFunction(() => /^Take 2/.test(document.getElementById('status').textContent), null, { timeout: 30000 })
    await page.waitForTimeout(seconds * 1000 + 1500)
    await page.click('#record')
    await done(page, '^(Take 2 merged|That did not)')
    const after = await read(page)
    const status = await page.textContent('#status')
    console.log(`   ${label}: ${status}`)
    if (expectMerge) {
      check('take 1 alone has the wrong key and the ghost', sorted(before.notes.map((n) => n.pitch)) === sorted(flawed.map(([, , p]) => p)))
      check('two takes: merged', after.takes === 2 && status.startsWith('Take 2 merged'))
      // Two takes cannot say which of 73 and 74 was meant, so neither stays; the ghost goes too.
      const agreed = PIECE.filter(([b, , p]) => !(b === 1 && p === 74)).map(([, , p]) => p)
      check('two takes: only what both agree on', sorted(after.notes.map((n) => n.pitch)) === sorted(agreed), sorted(after.notes.map((n) => n.pitch)))
      check('two takes: still 4 bars at the first take\'s tempo', after.sheet.measures === 4 && Math.abs(after.sheet.bpm - 100) <= 2, `${after.sheet.measures} bars, ${after.sheet.bpm}`)
      // A third take settles it by majority.
      await page.click('#take')
      await page.waitForFunction(() => /^Take 3/.test(document.getElementById('status').textContent), null, { timeout: 30000 })
      await page.waitForTimeout(seconds * 1000 + 1500)
      await page.click('#record')
      await done(page, '^(Take 3 merged|That did not)')
      const third = await read(page)
      console.log(`   third take: ${await page.textContent('#status')}`)
      if (process.env.DEBUG) {
        const per = await page.evaluate(() => window.pianoscribe.takeNotes())
        const show = (ns) => ns.filter((n) => n.pitch === 55 || n.pitch === 74).map((n) => `${n.pitch}@${n.start.toFixed(2)}+${n.duration.toFixed(2)}`).join('  ')
        per.forEach((ns, i) => console.log(`   take ${i + 1}: ${show(ns)}`))
        console.log(`   merged: ${show(third.notes)}`)
      }
      check('three takes: the sheet is the piece', third.takes === 3 && sorted(third.notes.map((n) => n.pitch)) === sorted(PIECE.map(([, , p]) => p)), sorted(third.notes.map((n) => n.pitch)))
      if (shots) await page.screenshot({ path: path.join(shots, 'takes.png'), fullPage: true })
    } else {
      check('unrelated take: left out, sheet unchanged', after.takes === 1 && sorted(after.notes.map((n) => n.pitch)) === sorted(before.notes.map((n) => n.pitch)), status)
    }
    await browser.close()
  }
  console.log(ok ? 'extras: ok' : 'extras: FAILED')
  process.exit(ok ? 0 : 1)
})()
