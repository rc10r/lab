// Tests de la logique pure (tuyaux + simulation). Lancer : node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const P = require('../js/pipes.js');
const SIM = require('../js/sim.js');

const DIR = { N: 0, E: 1, S: 2, W: 3 };

// Trouve la rotation d'une pièce qui ouvre exactement vers les côtés demandés
function piece(type, sides) {
  const want = sides.map((s) => DIR[s]).sort().join();
  for (let rot = 0; rot < 4; rot++) {
    if (P.openings({ type, rot }).sort().join() === want) return { type, rot };
  }
  throw new Error('pièce impossible : ' + type + ' ' + sides);
}
function build(list) {
  const cells = {};
  list.forEach(([x, y, type, sides]) => { cells[P.key(x, y)] = piece(type, sides.split('')); });
  return cells;
}
const H = 'straight', E = 'elbow', T = 'tee', X = 'cross';

const SOLUTIONS = [
  // Niveau 1 : le tracé gris
  [[0, 0, H, 'WE'], [1, 0, H, 'WE'], [2, 0, H, 'WE'], [3, 0, E, 'WN'],
   [0, 2, H, 'WE'], [1, 2, H, 'WE'], [2, 2, H, 'WE'], [3, 2, H, 'WE'], [4, 2, E, 'WN'], [4, 1, E, 'SE'], [5, 1, H, 'WE']],
  // Niveau 2 : un té pour nourrir deux bouches
  [[0, 0, H, 'WE'], [1, 0, H, 'WE'], [2, 0, H, 'WE'], [3, 0, H, 'WE'], [4, 0, H, 'WE'], [5, 0, E, 'WN'],
   [0, 2, H, 'WE'], [1, 2, H, 'WE'], [2, 2, H, 'WE'], [3, 2, T, 'WNS'],
   [3, 1, E, 'SE'], [4, 1, H, 'WE'], [5, 1, H, 'WE'], [6, 1, H, 'WE'], [7, 1, H, 'WE'],
   [3, 3, H, 'NS'], [3, 4, E, 'NE'], [4, 4, H, 'WE'], [5, 4, H, 'WE'], [6, 4, H, 'WE'], [7, 4, H, 'WE']],
  // Niveau 3 : une croix, trois bouches, des piliers à contourner
  [[0, 0, H, 'WE'], [1, 0, H, 'WE'], [2, 0, H, 'WE'], [3, 0, H, 'WE'], [4, 0, H, 'WE'], [5, 0, H, 'WE'], [6, 0, H, 'WE'], [7, 0, E, 'WN'],
   [0, 2, H, 'WE'], [1, 2, H, 'WE'], [2, 2, X, 'NESW'],
   [2, 1, E, 'SE'], [3, 1, H, 'WE'], [4, 1, H, 'WE'], [5, 1, H, 'WE'], [6, 1, H, 'WE'], [7, 1, H, 'WE'], [8, 1, H, 'WE'], [9, 1, H, 'WE'],
   [3, 2, H, 'WE'], [4, 2, E, 'WS'], [4, 3, E, 'NE'], [5, 3, H, 'WE'], [6, 3, E, 'WN'], [6, 2, E, 'SE'], [7, 2, H, 'WE'], [8, 2, H, 'WE'], [9, 2, H, 'WE'],
   [2, 3, H, 'NS'], [2, 4, H, 'NS'], [2, 5, E, 'NE'], [3, 5, H, 'WE'], [4, 5, H, 'WE'], [5, 5, H, 'WE'], [6, 5, H, 'WE'], [7, 5, H, 'WE'], [8, 5, H, 'WE'],
   [9, 5, E, 'WN'], [9, 4, E, 'SE']]
];

test('chaque niveau a une solution sans fuite', () => {
  P.LEVELS.forEach((L, i) => {
    SOLUTIONS[i].forEach(([x, y]) => assert.ok(!P.isPillar(L, x, y), `niveau ${i + 1} : pièce sur un pilier en ${x},${y}`));
    const net = P.analyse(L, build(SOLUTIONS[i]));
    assert.strictEqual(net.fed, L.bouches.length, `niveau ${i + 1} : bouches alimentées`);
    assert.strictEqual(net.steamLeaks, 0, `niveau ${i + 1} : fuites de vapeur`);
    assert.strictEqual(net.smokeLeaks, 0, `niveau ${i + 1} : fuites de fumée`);
    assert.ok(net.smokeOut, `niveau ${i + 1} : cheminée`);
  });
});

test('sans tuyau, vapeur et fumée fuient au départ', () => {
  const net = P.analyse(P.LEVELS[0], {});
  assert.strictEqual(net.fed, 0);
  assert.strictEqual(net.steamLeaks, 1);
  assert.ok(net.steam.leaks[0].source);
  assert.ok(!net.smokeOut);
});

test('un tuyau mal raccordé fait une fuite', () => {
  const cells = build(SOLUTIONS[0]);
  cells[P.key(2, 2)] = piece(H, ['N', 'S']);        // tourné de travers
  const net = P.analyse(P.LEVELS[0], cells);
  assert.strictEqual(net.fed, 0);
  assert.ok(net.steamLeaks >= 1);
});

test("l'aimantation choisit la rotation qui se raccorde", () => {
  const L = P.LEVELS[0];
  assert.deepStrictEqual(P.openings({ type: H, rot: P.bestRot(L, {}, 0, 2, H) }).sort(), [1, 3]);
  const cells = build([[0, 0, H, 'WE'], [1, 0, H, 'WE'], [2, 0, H, 'WE']]);
  assert.deepStrictEqual(P.openings({ type: E, rot: P.bestRot(L, cells, 3, 0, E) }).sort(), [0, 3]);
});

function run(b, net, seconds, dt = 0.1) {
  const events = [];
  for (let t = 0; t < seconds; t += dt) events.push(...SIM.step(b, dt, net));
  return events;
}
const GOOD = P.analyse(P.LEVELS[0], build(SOLUTIONS[0]));
const NOPIPE = P.analyse(P.LEVELS[0], {});

test("il faut du combustible pour qu'une allumette prenne", () => {
  const b = SIM.newBoiler(1);
  assert.strictEqual(SIM.strike(b), 'nofuel');
  SIM.addFuel(b, 'wood');
  assert.strictEqual(SIM.strike(b), 'ok');
  assert.ok(run(b, GOOD, 4).includes('lit'));
  assert.ok(b.lit);
});

test("l'allume-feu accélère la prise", () => {
  const slow = SIM.newBoiler(1), fast = SIM.newBoiler(2);
  SIM.addFuel(slow, 'coal'); SIM.strike(slow);
  SIM.addFuel(fast, 'coal'); fast.starter = true; SIM.strike(fast);
  assert.ok(fast.igniting < slow.igniting);
});

test('bien raccordée et bien chauffée, la chaudière alimente la machine', () => {
  const b = SIM.newBoiler(1);
  SIM.addFuel(b, 'wood'); SIM.addFuel(b, 'wood'); SIM.addFuel(b, 'coal');
  SIM.strike(b);
  const ev = run(b, GOOD, 40);
  assert.ok(!ev.includes('fire'));
  assert.ok(SIM.power(b, GOOD) > 0.9);
  assert.ok(b.stars > 1);
  assert.strictEqual(SIM.power(b, NOPIPE), 0);
});

test('trop de combustible : surchauffe puis incendie', () => {
  const b = SIM.newBoiler(1);
  for (let i = 0; i < 6; i++) SIM.addFuel(b, 'coal');
  SIM.strike(b);
  assert.ok(run(b, GOOD, 60).includes('fire'));
  assert.strictEqual(SIM.power(b, GOOD), 0);
});

test('fumée non évacuée : la pièce s’enfume puis incendie', () => {
  const b = SIM.newBoiler(1);
  SIM.addFuel(b, 'coal'); SIM.strike(b);
  assert.ok(run(b, NOPIPE, 80).includes('fire'));
});

test('les secours éteignent ; un gros incendie abîme la chaudière', () => {
  const b = SIM.newBoiler(1);
  SIM.addFuel(b, 'coal'); SIM.strike(b);
  run(b, NOPIPE, 80);
  run(b, NOPIPE, 30);                                // on laisse grossir
  assert.ok(b.fire > 60);
  assert.strictEqual(SIM.extinguish(b, 40), false);
  let out = false;
  for (let i = 0; i < 10 && !out; i++) out = SIM.extinguish(b, 40);
  assert.ok(out);
  assert.strictEqual(b.fire, 0);
  assert.ok(!b.lit);
  assert.ok(b.damages.some((d) => d.kind === 'plate'));
});

test('un mois d’abandon : 4 pannes, réparables avec les bons outils', () => {
  const b = SIM.newBoiler(1);
  SIM.addFuel(b, 'wood'); SIM.strike(b); run(b, GOOD, 5);
  assert.strictEqual(SIM.elapse(b, 30 * SIM.DAY), 4);
  assert.ok(!b.lit && b.rust);
  assert.strictEqual(SIM.status(b, b.last), 'alert');
  assert.strictEqual(SIM.repair(b, 'bolt', 'hammer'), 'wrong');
  assert.strictEqual(SIM.repair(b, 'bolt', 'wrench'), 'fixed');
  assert.strictEqual(SIM.repair(b, 'plate', 'hammer'), 'step');
  assert.strictEqual(SIM.repair(b, 'plate', 'hammer'), 'fixed');
  assert.strictEqual(SIM.repair(b, 'panel', 'screw'), 'step');
  assert.strictEqual(SIM.repair(b, 'panel', 'wrench'), 'fixed');
  assert.strictEqual(SIM.repair(b, 'plank', 'nail'), 'step');
  assert.strictEqual(SIM.repair(b, 'plank', 'hammer'), 'fixed');
  assert.ok(!b.rust && !b.damages.length);
  assert.strictEqual(SIM.elapse(b, 30 * SIM.DAY), 4);   // et ça recommence le mois suivant
});

test('état du menu : éteinte, allumée, puis éteinte quand le bois est fini', () => {
  const b = SIM.newBoiler(1);
  assert.strictEqual(SIM.status(b, b.last), 'off');
  SIM.addFuel(b, 'wood'); SIM.strike(b); run(b, GOOD, 5);
  assert.strictEqual(SIM.status(b, b.last + 10 * 1000), 'lit');
  assert.strictEqual(SIM.status(b, b.last + 120 * 1000), 'off');
});
