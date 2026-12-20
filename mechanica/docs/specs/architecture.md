# Architecture

Last updated: 2026-12-08. Product context: [PRD](../prd/README.md).

## Tech Stack

| Layer | Choice | Why | Tradeoff |
| --- | --- | --- | --- |
| UI | Plain HTML + CSS, no framework | Three panels and a canvas. Nothing to manage. | Panel HTML is built from strings by hand. |
| Rendering, flat | Canvas 2D | Hundreds of teeth at 60 fps, full control of drawing. | No DOM for parts: hit-testing and accessibility are ours to do. |
| Rendering, 3D | three.js (WebGL), vendored in `vendor/three/`, loaded on demand through an import map | Layers become visible depth. The one runtime dependency, and still clone-and-run. | 2.1 MB of library code in the repo, updated by hand. Without WebGL the bench stays flat. |
| Language | JavaScript ES modules, no build step | Open the folder with any static server and it runs. | No types, no bundling, no minification. |
| Physics | Own solver, fixed 1 ms step | A general engine would collide gear teeth: slow and inaccurate for clockwork. | Every new mechanism type needs its own model. |
| Storage | `localStorage` | No server, no account. | One bench per browser, no sharing. |
| Languages | Plain strings in `src/lang/<code>.js`, looked up by key | No library, no build step, and Node can test every text. | No plural or gender rules: texts are written to avoid needing them. |
| Tests | `node --test`, zero dependencies | The core is DOM-free, so Node runs it directly. | The canvas layer is not covered. |
| Serving | `python3 -m http.server` | ES modules need HTTP. Python is already there. | None for a static site. |

There is no backend, database, auth or infrastructure.

## Modules

```
index.html, style.css        static shell: top bar, palette, stage, side panel; the import map
vendor/three/                three.js, copied unmodified from npm (version in its README)
src/sim.js      DOM-free     model helpers, compile(), step(), read-outs
src/presets.js  DOM-free     the reference clock at every guide stage
src/guide.js    DOM-free     goals, checks, texts, guide position, what beginner mode shows
src/edit.js     DOM-free     placement, snapping, dragging, save format
src/depth.js    DOM-free     where parts sit in depth; ray geometry for pointing in 3D
src/i18n.js     DOM-free     the current language, text lookup, number format
src/lang/*.js   DOM-free     every text the player reads, one file per language
src/render.js   canvas       draws a world flat; outlines shared with the 3D view
src/view2d.js   canvas       the flat view: pan/zoom camera over render.js, picking
src/view3d.js   three.js     the 3D view: scene, orbit camera, picking by ray
src/app.js      DOM          events, modes, undo, storage, sound, the frame loop
```

Dependency direction, never the reverse:

```
app.js ──> view2d.js ──> render.js ──> sim.js
   ├ · · > view3d.js ──> render.js, depth.js, three      (dynamic import)
   ├─────> edit.js ────> sim.js
   ├─────> guide.js ───> sim.js
   └─────> presets.js ─> sim.js
                         depth.js ───> sim.js

i18n.js ──> lang/*.js        used by app.js, guide.js, presets.js and view3d.js
```

Rules:

- `sim.js`, `presets.js`, `guide.js`, `edit.js`, `depth.js`, `i18n.js` and the language files never touch the DOM, timers, storage or three.js. *(STATIC-4)*
- Anything with a rule worth testing lives in one of the first five.
- No prose in the code: a text the player reads is a key in every language file. *(I18N-6, STATIC-8)*
- `app.js` only wires: it reads the DOM, calls the modules, writes the DOM.
- The views read the world and never change it. Both offer the same interface, listed at the top of `view2d.js`. *(STATIC-7)*
- Only `view3d.js` imports three.js, and `app.js` imports `view3d.js` dynamically. A missing dependency costs the 3D view and nothing else. *(STATIC-7)*
- The model stays flat: `x`, `y` and a `layer` number. Depth in millimetres exists only in `depth.js`, for display and pointing.

## Conceptual Data Model

One plain object, the **world**, holds the whole bench. It is the save format too.

| Entity | Key fields | Notes |
| --- | --- | --- |
| World | `version`, `nextId`, `tick`, `time`, `rotors`, `pendulums`, `dials` | `version` is 1. Ids are unique across everything. |
| Rotor | `id`, `x`, `y`, `host`, `angle`, `omega`, `parts` | An arbor, or a sleeve when `host` is an arbor's id. |
| Part: gear | `teeth`, `layer`, `phase` | `phase` is cosmetic tooth alignment. |
| Part: escape | `teeth`, `layer`, `dir`, `phase` | `dir` is the way it is meant to turn. |
| Part: drum | `radius`, `mass`, `dir`, `cordOut`, `drop` | `cordOut` grows until `drop`: the floor. |
| Part: hand | `style`, `length`, `offset` | `offset` lets hands be set without moving the train. |
| Pendulum | `id`, `x`, `y`, `length`, `bobMass`, `q`, `theta`, `omega` | `x`,`y` is the anchor pivot. |
| Dial | `id`, `x`, `y`, `radius`, `style` | Decorative. |

Relationships:

- A rotor owns its parts. Parts on one rotor turn together.
- Gears on different rotors mesh by geometry, not by reference: same layer, right distance.
- A pendulum pairs with an escape wheel by geometry too: pivot at the right distance.
- A sleeve shares its host's position and nothing else.

Derived, never saved: the **compiled** bench (`compile(world)`), run-time scratch fields starting with `_`, `held`, and `periods`.

Details: [simulation.md](./simulation.md).

## Key Technical Decisions

1. **Connections are geometric.**
   Rationale: the player connects parts by placing them. No wiring UI, and dragging a gear away disconnects it.
   Tradeoff: `compile()` must run after every edit, and tolerances need care.

2. **Gear meshes are exact ratio constraints.**
   Rationale: a train of any size becomes one coordinate. It is exact, stable and fast enough for 600×.
   Tradeoff: no backlash, no tooth friction, no torque limits. Impossible loops jam instead of breaking.

3. **The escapement is a real contact, solved with impulses.**
   Rationale: the product promise is that the tick is not scripted. Rate and amplitude must emerge.
   Tradeoff: a 1 ms fixed step, and geometry that is specific to the deadbeat anchor.

4. **The guide judges the compiled bench, not the player's actions.**
   Rationale: any working design passes, and the guide survives undo, load and free editing.
   Tradeoff: checks need physical quantities, and some need time to measure.

5. **The world is plain JSON.**
   Rationale: save, load, undo and test fixtures are all `JSON.stringify`.
   Tradeoff: no methods on entities, and the format needs a `version` to evolve.

6. **3D is a view, not a model.**
   Rationale: the physics is planar, and a flat world keeps saves, tests and the 2D view unchanged. The 3D view turns the cursor into a ray and hands `edit.js` a flat bench point, so every placement rule is shared.
   Tradeoff: depth cannot be edited freely. A part's depth is its layer, and drum, pendulum, dial and hands sit at fixed depths.

7. **One dependency, kept at arm's length.**
   Rationale: writing a 3D renderer is not the product. three.js is loaded only when the 3D view opens.
   Tradeoff: "no dependencies" is no longer true, and the scene itself is checked by hand.

8. **The dependency is vendored, not installed.**
   Rationale: "open the folder with any static server and it runs" is a product promise. `vendor/three/` holds the two build files and the licence, unmodified; `package.json` has no dependencies. *(STATIC-7)*
   Tradeoff: 2.1 MB in git, and updates are a manual copy. The steps are in `vendor/three/README.md`.

9. **Texts are data.**
   Rationale: a language is one file of strings under fixed keys, with `{blanks}` for numbers. The code picks the key and computes the numbers; it never builds a sentence. Tests can then compare languages key by key.
   Tradeoff: no grammar engine. A sentence cannot change with a count, so texts are worded to hold for any number.

## Testing Strategy

- Every rule in the specs has an id (`SIM-4`, `GUIDE-7`, …). Test titles start with the id.
- `test/model.test.mjs` — the model and physics in small pieces.
- `test/sim.test.mjs` — the clock as a whole: emergent behaviour.
- `test/guide.test.mjs` — what each goal accepts and rejects.
- `test/edit.test.mjs` — placement rules, save format, and a full build by hand.
- `test/depth.test.mjs` — the 3D view's depth layout and what a ray picks (VIEW-n).
- `test/i18n.test.mjs` — every language has every text, and the guide reads properly in each (I18N-n).
- `test/static.test.mjs` — `index.html` and `app.js` still line up with the modules.
- `app.js`, `render.js`, `view2d.js` and `view3d.js` are checked by hand. See the checklist in [editor.md](./editor.md).

Run with `npm test`. The suite takes under a second.

## Extending

- **A new part type**: model helper and physics in `sim.js`, placement in `edit.js`, drawing in `render.js` and `view3d.js`, its depth in `depth.js`, palette entry in `index.html` inside a `data-box`. *(STATIC-2 and STATIC-6 fail until the palette, `edit.js` and the guide agree.)*
- **A new language**: one file in `src/lang/`, one line in `i18n.js`, one button in `index.html`. Steps in [editor.md](./editor.md), "Languages".
- **A new guided build**: a `STEPS`-like list and staged reference builds. `guide.js` currently holds one list. Selecting between builds is not designed yet.
- **A new physics domain** (fluids, heat): not designed. It will need its own solver beside `step()`.
