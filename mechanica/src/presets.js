// Reference build of a classic weight-driven longcase movement, available at every stage of
// the guided build (stage n = the bench as it stands once step n of the guide is done):
//   great wheel 96 -> centre pinion 8        (drum turns once per 12 h)
//   centre wheel 64 -> third pinion 8        (x8)
//   third wheel 60 -> escape pinion 8        (x7.5, so the escape wheel turns once a minute)
//   30-tooth escape wheel + seconds pendulum (one tooth per 2 s swing)
//   motion work 10 -> 30, 8 -> 32            (12:1, hour hand on a sleeve around the centre arbor)
import { emptyWorld, addRotor, mkGear, mkEscape, mkDrum, mkHand, mkPendulum, mkDial, escGeom, pitchR, circleIntersections } from './sim.js';
import { t } from './i18n.js';

export const FULL = 11;

export function buildClock(stage = FULL) {
  const w = emptyWorld();
  const has = (n) => stage >= n;
  const opt = (n, ...parts) => (has(n) ? parts : []);
  const centre = { x: 0, y: 0 }, esc = { x: 0, y: -110 };
  const great = { x: -100, y: Math.sqrt(130 * 130 - 100 * 100) };
  const third = circleIntersections(
    { ...centre, r: pitchR(64) + pitchR(8) },
    { ...esc, r: pitchR(60) + pitchR(8) },
  ).find((p) => p.x > 0);

  if (has(1)) addRotor(w, great.x, great.y, [...opt(2, mkGear(w, 96, 0)), mkDrum(w, { dir: -1 })]);
  let c = null;
  if (has(2)) c = addRotor(w, centre.x, centre.y, [mkGear(w, 8, 0), ...opt(3, mkGear(w, 64, 1)), ...opt(9, mkGear(w, 10, 3)), ...opt(8, mkHand(w, 'minute'))]);
  if (has(3)) {
    addRotor(w, third.x, third.y, [mkGear(w, 8, 1), mkGear(w, 60, 2)]);
    addRotor(w, esc.x, esc.y, [mkGear(w, 8, 2), ...opt(4, mkEscape(w, 30, 1, 1)), ...opt(7, mkHand(w, 'second'))]);
  }
  if (has(9)) {
    addRotor(w, -40, 30, [mkGear(w, 30, 3), mkGear(w, 8, 4)]);
    addRotor(w, centre.x, centre.y, [mkGear(w, 32, 4), mkHand(w, 'hour')], c.id);
  }
  // 993.6 mm is the textbook seconds pendulum; 993.1 is what this one needs once its real swing is accounted for
  if (has(5)) mkPendulum(w, esc.x, esc.y - escGeom(30).D, { theta: has(6) ? 0.062 : 0, length: has(11) ? 993.1 : 993.6 });
  if (has(10)) {
    mkDial(w, 0, 0, 215, 'hours');
    mkDial(w, esc.x, esc.y, 26, 'seconds'); // small, so the escapement stays visible
  }
  if (has(FULL)) {
    // show 10:08 so the hands don't hide the escapement
    const TAU = Math.PI * 2;
    for (const r of w.rotors) {
      if (r.parts.some((p) => p.style === 'minute')) r.angle = (8 / 60) * TAU;
      if (r.parts.some((p) => p.style === 'hour')) r.angle = ((10 + 8 / 60) / 12) * TAU;
    }
  }
  return w;
}

// `label` is read in the current language each time it is asked for
export const PRESETS = {
  guided: { get label() { return t('preset.guided'); }, guide: true, build: () => emptyWorld() },
  clock: { get label() { return t('preset.clock'); }, build: () => buildClock() },
  empty: { get label() { return t('preset.empty'); }, guide: false, build: () => emptyWorld() },
};
