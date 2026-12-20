// Shared by the test files. Not a test itself (the test script only runs *.test.mjs).
import * as S from '../src/sim.js';

export const TAU = Math.PI * 2;
export const deg = (rad) => (rad * 180) / Math.PI;

/** Advance a compiled world by `seconds` of simulated time and write the angles back. */
export const run = (c, seconds) => { S.step(c, Math.round(seconds / S.DT)); S.sync(c); };

export const rotorWith = (w, pred) => w.rotors.find((r) => r.parts.some(pred));
export const partOf = (w, pred) => { for (const r of w.rotors) for (const p of r.parts) if (pred(p)) return p; return null; };
export const drumOf = (w) => partOf(w, (p) => p.type === 'drum');

/** Centre distance at which gears of `a` and `b` teeth mesh. */
export const mesh = (a, b) => S.pitchR(a) + S.pitchR(b);
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const close = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;
