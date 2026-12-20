# Mechanica

A browser sandbox for building mechanisms that actually work. The first bench is a
weight-driven pendulum clock: no electricity, just a falling weight, a gear train, an
anchor escapement and a pendulum.

No build step and nothing to install — plain HTML, canvas and ES modules. The one dependency,
[three.js](https://threejs.org) for the 3D view, is vendored in `vendor/three/`.

## Run

```fish
cd mechanica; and python3 -m http.server 5173
```

Then open <http://localhost:5173>. (ES modules need a server; opening `index.html` from disk won't work.)

Tests (physics, guide, editing rules, 3D geometry — under a second, three.js not needed):

```fish
npm test
```

## Play

You start with an empty bench and a **guided build**: eleven goals that take you from a bare
falling weight to a regulated clock with three hands. Each goal is checked against what your
mechanism actually does (speeds, directions, whether the escapement runs) — not against a fixed
recipe, so other tooth counts and layouts work too.

- Every step starts with **why** it is needed and **what** to reach. The how is yours to find.
- Stuck? **Give me a hint** nudges, **Show me how** reveals the recipe and points at the right arbor,
  **Do it for me** swaps in the reference build up to that step (Undo brings your bench back).
- **Load the finished clock** skips to the end.
- When a step is done the guide explains what you just saw before moving on.

**Beginner / Expert** (top right). Beginner starts with one part in the palette and adds tools,
settings and read-outs as the guide introduces them. Expert shows everything, and can hide the hints.

**2D / 3D** (top right of the bench). In 3D the six layers are real distances: tilt the view
(**Tilt** / **Front**, or right-drag) to look between the wheels. Pointing at a layer in the picker
brings that layer out. Everything works the same in both views.

**EN / FR** (top right) switches the whole bench between English and French at any time; it opens
in your browser's language when that is one of the two.

Once it runs, break it on purpose: a lighter weight (the swing shrinks until the clock stalls),
a different pendulum length (watch **Rate**, in seconds gained or lost per day), no anchor.

Parts go on **arbors**. Gears mesh when they sit on the same **layer** at the right centre distance
(they snap). A **sleeve** is a tube that turns freely around an arbor — that's how the hour hand
shares an axis with the minute hand.

## How the simulation works

`src/sim.js` (physics), `src/guide.js` (the goals and their checks), `src/edit.js` (placement and
snapping rules), `src/depth.js` (depth layout and pointing for the 3D view) and `src/presets.js`
(the reference clock) are DOM-free and run in Node. `src/app.js` wires them to the page;
`src/view2d.js` (over `src/render.js`) and `src/view3d.js` (three.js) draw.

Every text is a string in `src/lang/en.js` and `src/lang/fr.js` under the same key (`src/i18n.js`
looks them up). To add a language: copy `en.js`, translate it, list it in `i18n.js`, add its button to
`index.html`, and let `npm test` tell you what is missing.

- Meshing gears are exact ratio constraints, so each connected train has one degree of freedom.
  It is integrated with the train's reflected inertia, pivot friction and the torque of the weight.
- The pendulum is a separate body (gravity + air damping, full `sin θ`).
- The anchor escapement is a one-sided contact between tooth and pallet, solved with impulses at
  1 kHz: dead locking faces hold the wheel, slanted impulse faces let the wheel push the pendulum.
  The tick, the drop, the steady swing amplitude and the rate all emerge from that — nothing is scripted.

Units are real (mm, kg, s), so the numbers mean something: a 993.6 mm pendulum beats seconds.

## Docs

- [Product requirements](docs/prd/README.md) — what Mechanica is for, and the roadmap.
  Feature PRDs: [workbench](docs/prd/workbench.md), [guided build](docs/prd/guided-build.md).
- Specs: [architecture](docs/specs/architecture.md), [simulation](docs/specs/simulation.md),
  [guide](docs/specs/guide.md), [editor](docs/specs/editor.md).

Every rule in the specs has an id (`SIM-4`, `GUIDE-7`, `EDIT-2`, `VIEW-5`, …) and the test that
covers it starts with the same id. `I18N-n` are the language rules. The editor wiring and the two renderers are not covered by
automated tests; the manual checklist is at the end of the editor spec.

## Not there yet

- Gear teeth are drawn, not collided: a mesh is an ideal ratio (no backlash or tooth friction).
- The guide only knows the clock. No springs/ratchets/levers, no fluids or heat yet: those are the next benches.
