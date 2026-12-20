# Editor

Spec for `src/edit.js` and `src/depth.js` (rules, tested) and `src/app.js`, `src/render.js`, `src/view2d.js`, `src/view3d.js` (wiring and drawing, checked by hand), plus `src/i18n.js` and `src/lang/` (languages, tested). Tests: `test/edit.test.mjs` (EDIT-n), `test/depth.test.mjs` (VIEW-n), `test/i18n.test.mjs` (I18N-n), `test/static.test.mjs` (STATIC-n).

## Split of Responsibilities

- `edit.js` decides **where things go**: previews, snapping, placing, dragging, removing, the save format. No DOM.
- `depth.js` decides **how deep things sit** in the 3D view, and what a ray from the camera points at. No DOM, no three.js.
- `app.js` turns pointer and keyboard events into `edit.js` calls, and owns modes, undo, storage, sound and the frame loop.
- A **view** draws the world, the preview ("ghost"), the selection and the guide's pointers, and converts between the pointer and the bench. `view2d.js` is the flat one, over `render.js`. `view3d.js` is the three.js one.

All positions passed to `edit.js` are already in world millimetres. `zoom` (pixels per mm) only scales the reach of snapping.

## Tools

`gear`, `escape`, `drum`, `hand`, `sleeve`, `pendulum`, `dial`. The palette in `index.html` offers exactly these. *(STATIC-2)*

Palette options: `teeth`, `layer` (six swatches, one per layer), `hand` (kind), `dial` (kind).

## Modes

Two modes, switched in the top bar and remembered. Product intent: [workbench.md](../prd/workbench.md).

**Beginner** (default) shows only what the guide has introduced so far. The guide is always on.

| Appears with step | What |
| --- | --- |
| `power` | Drum tool. Play/pause, Undo. Weight setting of a drum. |
| `stage1` | Gear tool and its Teeth option. |
| `train` | The layer picker. Layer of a selected gear. Layer names in hover texts. The layer highlight on the bench. |
| `escwheel`, `anchor` | Escape wheel tool, then Anchor + pendulum tool. |
| `swing` | Speed buttons, Wind up (top bar and drum), Sound. |
| `seconds` | Hand tool and its Kind. *Clock shows*. Escape wheel teeth, pendulum length, the drum's Pulls direction. |
| `hours`, `dial` | Sleeve tool, then Dial tool. *Set hands to 12:00*. |
| `regulate` | *Rate*. |

Once the guide is finished, beginner mode hides nothing that has a step.

**Expert** shows everything at once, and adds what no step introduces: Elapsed, Period and Swing read-outs, the preset list, the dial kind, an escape wheel's layer, drum radius and drop, bob mass, hand length, dial radius, "Mount on this arbor" buttons, the calculated values, the shortcuts tip, and the *Hide hints* switch.

How it is marked up:

- `class="expert"`: expert only.
- `data-from="<step id>"`: from that guide step on.
- `data-box="<tool>"`: a tool and its options, shown from the step whose `tool` it is.
- In `app.js`, `X(html)` and `F(stepId, html)` do the same for inspector rows.

Every unlock point names a real step, and every tool has a box and a step. *(STATIC-6)*

Starting a step also preselects the hand kind that step is about.

## Languages

English and French. The switch (`EN` / `FR`, top right) is there in both modes.

**Where the words are.** Every text the player reads is a string in `src/lang/<code>.js`, under the same key in each language. `en.js` is the reference. `{name}` in a text is a blank filled in at run time. `i18n.js` holds the current language and looks texts up: `t(key, params)`.

**How the page gets them.**

- `index.html` carries the English, so the page reads before any script runs. An element with `data-t="<key>"` gets that text; `data-t-title="<key>"` gets that tooltip.
- `app.js` writes everything else through `t()`: inspector, guide panel, status lines, read-outs, hover line.
- The guide's steps read their texts from the current language each time they are asked. See [guide.md](guide.md).
- Switching re-renders the page in place. The bench, the guide position and the simulation are untouched.

**Numbers.** `num(x, digits)` and `numShort(x)` write decimals the way the language does: `1.1 h` in English, `1,1 h` in French. Unit symbols (mm, kg, s, min, h) are the same in both. Number fields keep the browser's own format.

**French typography.** `fr.js` is typed with ordinary spaces before `: ; ? !`; a helper in that file makes them non-breaking.

### I18N-1 Same texts in every language

- Every language has exactly the keys of the reference language, each a non-empty string.
- A translation uses the same blanks and the same markup tags as the reference text.

### I18N-2 Lookup

- `t` reads the current language and fills the blanks. A blank with no value stays visible.
- A missing text shows its key. An unknown language code selects English.

### I18N-3 Starting language

- The saved choice wins. Otherwise the first browser language we have, regional variants included (`fr-CA` is French). Otherwise English.

### I18N-4 Numbers

- Decimals follow the language, in formatted numbers and in the texts of the guide that quote the bench.

### I18N-5 The guide speaks every language

- In every language, every step describes itself on every reference bench: no unfilled blank, no `NaN`, no key showing.
- No step text is the same in two languages.

### I18N-6 No missing text, no dead text

- Every key the code or the page asks for exists. Every key in the language files is asked for somewhere.

### Adding a language

1. Copy `src/lang/en.js` to `src/lang/<code>.js` and translate the values. Keep keys, blanks and tags.
2. Import it in `src/i18n.js` and add it to `DICT`.
3. Add a `data-lang="<code>"` button to `#lang` in `index.html`.
4. `npm test`: I18N-1, I18N-5, I18N-6 and STATIC-8 say what is missing.

## Views

Two views of the same bench, switched on the stage (**2D | 3D**) and remembered. 3D is the default.

**Interface.** Both views offer: `resize`, `draw(scene)`, `point(ev, z)`, `screen(x, y, z)`, `planeFor(tool, opts, world)`, `mountAt(ev, world)`, `pick(ev, world)`, `pxPerMm`, `fit`, `clips`, `panStart`, `panMove`, `zoomAt`, `orbit`, `setTilt`. `app.js` never asks which one is active, except to hide the Tilt button. *(STATIC-7)*

**Fallback.** three.js is imported when the 3D view is first shown. If that fails, or WebGL is missing, or drawing throws, the flat view takes over and a status line says why.

### VIEW-1 Depth layout

- Layers are 24 mm apart and a gear is 7 mm thick: more air than brass, so layers read as separate.
- From back to front: pendulum (−80), drum (−40 to −8), layers 1 to 6 (from 0), dial, hour hand, minute hand, second hand.
- An escape wheel stays inside its layer. Out-of-range layers are clamped.

### VIEW-2 Arbors

- A rod is as long as the parts it carries, plus 4 mm at each end. It does not skewer wheels of other arbors in front of or behind it.
- A sleeve starts at its own first wheel. Its arbor pokes out in front to carry the minute hand.
- A bare arbor is a stub on the first layer.

### VIEW-3 Rays

- `rayAtZ(o, d, z)`: where a ray crosses a depth plane. `null` when it points away or runs parallel.
- `rayToAxis(o, d, x, y, z0, z1)`: how close a ray passes to a rod, and where along it.

### VIEW-4 Mounting in 3D

- With a tool in hand, the cursor's ray is tested against every rod first. Within reach (10 px, at least 7 mm), the part mounts on that arbor. A sleeve wins over the arbor it rides on.
- A rod only counts along its own length: aiming at the same bench position far in front of it does not mount.
- Otherwise the ray is cut by the tool's own plane (VIEW-6), and that bench point goes to `ghostFor` as in 2D.

### VIEW-5 Picking in 3D

- What the ray meets first is what is picked. Hits come nearest first, so repeated clicks cycle from front to back.
- A wheel is hit on its front face. A drum on its front face, or on its weight. A bare arbor on its rod. A dial on its ring only. The bob at the pendulum's depth, the anchor pivot at the escape wheel's depth.
- A hit carries its depth. A drag then moves in that plane, so the thing stays under the cursor.

### VIEW-6 Tool planes

- A gear or escape wheel is aimed in the middle of the chosen layer.
- A drum behind the first layer. A hand, a dial and a sleeve at the front.
- An anchor at the depth of the escape wheel on the bench, whichever layer that is.

### 3D view behaviour (manual)

- Perspective camera with a narrow field of view. **Front** looks straight on, **Tilt** from the upper left. Right-drag or Shift-drag turns the view freely, within limits.
- Left-drag on empty bench pans, the wheel zooms, both around the point under the cursor.
- The preview of a part mounted on an arbor lights up the rod, lengthened to reach the part's layer.
- While a gear or escape wheel is being placed, or a layer swatch is pointed at, that layer's plane is tinted and the wheels of other layers fade. The flat view fades the other layers too.
- Selecting an arbor rings every part it carries, each at its own depth.

## Rules

### EDIT-1 Placing parts

- `ghostFor(world, tool, pt, opts, zoom)` returns the preview: `{ tool, x, y, mount, part, snapped }`. It changes nothing.
- `place(world, ghost)` commits exactly that preview and returns what to select.
- A gear, escape wheel, drum or hand clicked on empty bench gets a new arbor there.
- Clicked within reach of an arbor's centre, it is mounted on that arbor.
- Every placed object gets a fresh, unique id.
- Options are sanitised: teeth 6–144 (default 32), layer 0–5, hand kind defaults to minute.
- A new drum pulls anticlockwise, so the reference train shows clockwise hands.

### EDIT-2 Gear snapping

- Near the rim of a same-layer gear, a gear snaps to the exact mesh distance, keeping the cursor's direction.
- Near two candidate meshes, it snaps to the point that satisfies both.
- Gears on other layers are ignored. Out of reach, there is no snap.
- Reach is a screen distance: 14 px, at least 5 mm. Zoomed out, it covers more millimetres.

### EDIT-3 Sleeves

- A sleeve needs an arbor. Clicked on empty bench, nothing is placed.
- One sleeve per arbor. No sleeve on a sleeve.
- With a sleeve present, a click on that centre mounts on the sleeve.

### EDIT-4 Anchors

- The pivot snaps to distance `D` from an escape wheel. Reach: 16 px, at least 6 mm.
- Within about 8° of straight above the wheel, it snaps to straight above.
- Fitting an anchor, or mounting an escape wheel, brings every train to rest first. A whirling train must not kick the pendulum into motion: the player should see the clock lock.

### EDIT-5 Dials

- A dial centres on an arbor when dropped within reach of one. Otherwise it stays where it was dropped.
- Radius: 215 mm for hours, 26 mm for seconds.

### EDIT-6 Dragging

- An arbor moves with its sleeve. Its gears re-snap against the rest of the bench.
- Grabbing the sleeve moves the same stack.
- A pendulum pivot snaps as in EDIT-4. A dial snaps as in EDIT-5.
- Out of reach, the object follows the cursor and its connections break.

### EDIT-7 Other actions

- `remove` deletes an arbor (with its sleeve), a pendulum or a dial.
- `windUp` sets every drum's `cordOut` to 0.
- `setHands12` gives every hand an offset so it points to 12. The train does not move, and the hands keep counting from there.

### EDIT-8 Save format

- `serialize(world)` is the world as JSON, minus keys starting with `_`, `held` and `periods`.
- `parseWorld(text)` returns a world, or `null` for anything that is not a version-1 world.
- A clock saved mid-swing and reloaded keeps the same time on its hands and carries on running.
- Right after loading, the guide still sees every finished step as finished.

### EDIT-9 The how-to recipes work

- Following the guide's how-to texts click by click, through `ghostFor` and `place`, yields a finished clock.
- The guide advances exactly one step at each stage of that build.

### STATIC-1 to STATIC-8

- Every element `app.js` looks up by id exists in `index.html`.
- The palette and `edit.js` agree on the tools. Every step's tool is in the palette.
- Every guide button has a handler.
- The DOM-free modules (the five rule modules, `i18n.js` and the language files) stay DOM-free, and free of three.js.
- Every preset builds a fresh version-1 world.
- Beginner mode unlocks things at real guide steps, every tool has a box and a step, and the page starts in beginner mode before any script runs.
- three.js is vendored: the import map points into `vendor/three/`, every file the entry imports is there with the licence, the version in its README is the one in the code, and `package.json` has no dependencies. It is imported only by `view3d.js`, and `view3d.js` only on demand. Both views have every method of the view interface.
- The page is tagged for translation: the English written in `index.html` is the English of `lang/en.js`, no visible text is left untagged, and `#lang` has one button per language.

## App Behaviour (manual)

Not covered by automated tests.

**Picking, flat view.** Topmost hit wins: pendulum bob, anchor pivot, dial ring, weight, then parts by layer (front first), then the bare arbor. Clicking the same spot again cycles through stacked hits. The 3D view picks by ray: VIEW-5.

**Pointer.**

- Click with a tool: place. Click without: select. Drag: move.
- Drag the bob: hold the pendulum and set its angle, up to ±0.21 rad. Release starts it.
- Drag empty bench, or middle button: pan. Wheel: zoom around the cursor.
- Right-drag or Shift-drag: turn the 3D view. In the flat view it pans.

**Keys.** Space play/pause · Esc cancel tool or selection · Del/Backspace delete selection · F flip the selected drum or escape wheel · W wind up · Ctrl/⌘ Z undo. Ignored while typing in a field.

**Undo.**

- A snapshot of world and guide position is taken before every change. Up to 60.
- Rapid changes to one field within 1.5 s collapse into one snapshot.
- Undo is not saved across reloads.

**Storage.**

- `mechanica.bench.v1`: the world. `mechanica.guide.v1`: the guide position.
- `mechanica.prefs.v1`: `{ mode, view, tilt, lang }`. Defaults: beginner, 3D, tilted, and the browser's language if we have it (I18N-3).
- A guide position saved before help levels existed (`how: true`) loads with the recipe open.
- Saved 400 ms after the last change. If storage is unavailable, the bench just does not persist.
- First visit: empty bench, guide on, beginner mode, 3D view.

**Loop.**

- One `requestAnimationFrame` loop. Real time per frame is capped at 0.25 s.
- Steps owed = real time × speed (1, 10, 60 or 600) / `DT`, run in chunks of 1000.
- After 18 ms of stepping in one frame, the rest is dropped: the bench runs as fast as it can.
- Read-outs and the guide refresh every 150 ms.
- Guided build only: with no escapement on the bench, a weight on the floor rewinds after 1.3 s.

**Sound.** One filtered noise burst per escapement event, two pitches for tick and tock, at most one per 60 ms, only at 1×.

**Small screens.** There is no phone layout and no touch input. Under 760 px of width, a line in the top bar says the bench needs a wide screen and a mouse.

**Status messages.** Collision, ratio jam and backward wheel always show. During the guided build, softer advice is left to the guide.

## Manual Checklist

Run after changing `app.js`, `render.js`, `view2d.js`, `view3d.js`, `index.html` or `style.css`. Do steps 2 to 7 once in each view.

1. First visit (clear site data): beginner mode, 3D view, empty bench, step 1. The palette shows only the drum, pulsing. The guide shows *Why* and *Your goal*.
2. Place a drum: the weight falls, rewinds, and the view zooms out to show the drop. *Next step* reveals the gear tool.
3. Mount a gear on the drum; a second gear's preview snaps to the rim. Step 2 passes.
4. *Give me a hint* adds the hint, *Show me how* adds the recipe and a pointer on the bench, *Do it for me* replaces the bench. Undo restores it.
5. At step 3 the layer picker appears. Pointing at a swatch tints that layer and fades the others.
6. Drag an arbor out of mesh and back: it snaps, and the train reconnects.
7. Drag the bob and release: the clock ticks. Sound plays at 1×.
8. In 3D: *Front* and *Tilt* swing the camera, right-drag turns it, and a click on a rod's end mounts on that arbor.
9. Select the pendulum, change its length: the rate read-out responds.
10. Switch to *Expert*: every tool, read-out and setting is there at once. Switch back: the bench and the step are unchanged.
11. Reload: the same bench, step, mode, view and language come back.
12. *Start over*, *Load the finished clock* and (expert) *Hide hints* each do what they say.
13. Rename `vendor` away and reload: the flat view shows, with a status line about 3D. Rename it back.
14. Switch to *FR* mid-step: top bar, palette, guide, inspector, status line and the 3D layer label are in French, decimals use a comma, no label is cut off, and the bench and the step have not moved. Switch back to *EN*.
15. No errors in the console.
