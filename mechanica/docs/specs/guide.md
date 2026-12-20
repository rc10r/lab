# Guide

Spec for `src/guide.js` and `src/presets.js`. Tests: `test/guide.test.mjs` (GUIDE-n). Product intent: [guided-build.md](../prd/guided-build.md).

## Principle

A step is done when the **mechanism does the job**. The guide looks at the compiled bench. It never looks at clicks, tools or the order of actions.

A step first says **why** it exists, then **what** to reach. It does not say **how** until asked. The player works out the how.

## Shape of a Step

| Field | Type | Purpose |
| --- | --- | --- |
| `id` | string, unique | Stable name. Tests and beginner mode use it. |
| `title` | string, from the language file | Shown as the heading. |
| `tool` | palette tool or `null` | Highlighted in the palette while the step is open. In beginner mode, the step that makes the tool appear. |
| `why` | HTML string or `(a) => string` | The problem this step solves. Always shown. May quote the player's own numbers. |
| `goal` | HTML string | The outcome to reach. States any numeric target. Says what, never how. |
| `hint` | HTML string | A nudge: the idea, not the recipe. Shown on request. |
| `how` | HTML string | A concrete recipe. Must work when followed literally. Shown on a second request. |
| `insight` | string or `(a) => string` | "What just happened". May quote the player's own numbers. |
| `check` | `(a) => true / false / null` | Is it done? `null` means "cannot tell yet". |
| `progress` | `(a) => string`, optional | What the bench does now and what is wrong. |
| `marks` | `(a) => [{x, y, r, label, back}]`, optional | Pointers drawn on the bench with the recipe. `back` marks something that hangs behind the movement (the bob). |

`a` is the result of `analyse(world, c)`. `textOf(step, field, a)` reads a text field, whether string or function.

**Where the words are.** `guide.js` holds no prose. The texts are in `src/lang/<code>.js` under `guide.<step id>.<field>`, with the live feedback and pointer labels beside them. A text field a step does not define is read from the current language every time it is asked for, so `step.goal` is always a string in the language on screen. A step defines a field itself only to fill in the player's numbers: `(a) => t('guide.train.why', { x, last })`. Languages: [editor.md](editor.md), "Languages".

## GUIDE-1 Every step is complete

- Ids are unique. `title`, `why`, `goal`, `hint`, `how`, `insight` and `check` exist.
- `tool` is `null` or a real palette tool.
- `progress`, `marks` and every text field never throw, on any bench, and read properly on an empty one.

## Analysis

`analyse(world, c)` describes the bench relative to its **drum**.

| Field | Meaning |
| --- | --- |
| `di`, `drum` | Index of the first rotor carrying a drum, and the drum. `di = −1` without one. |
| `inTrain(i)` | Is rotor `i` geared to the drum? |
| `speed(i)` | How many times faster than the drum rotor `i` turns. 0 outside the train. |
| `maxSpeed`, `fastest` | The highest `speed` and its rotor. The drum itself counts as 1. |
| `trainSize` | Number of rotors in the drum's train. |
| `escRotor`, `esc` | The fastest in-train rotor with an escape wheel, and its escapement if an anchor is paired. |
| `period(i)` | Seconds per turn of rotor `i` once the clock runs: ideal pendulum period × escape teeth × ratio. |
| `cw(i)` | Does rotor `i` turn clockwise when the escape wheel turns its intended way? |
| `hand(style)` | Rotor carrying that hand. In-train hands win. |
| `lastHours(ratio)` | Hours the weight would last if an arbor `ratio` times faster than the drum turned once a minute: drop ÷ drum circumference × ratio ÷ 60. |

"Running" means: an escapement exists, is not driven backwards, not jammed, the bob is not held, a weight still hangs, and the swing is wide enough to unlock the pallets.

## The Steps

| # | id | Tool | Done when |
| --- | --- | --- | --- |
| 1 | `power` | drum | A drum exists. |
| 2 | `stage1` | gear | Something in the drum's train turns faster than the drum. Any gain. |
| 3 | `train` | gear | An arbor turns at least 300× faster than the drum. |
| 4 | `escwheel` | escape | An escape wheel sits on the fastest arbor of the drum's train. |
| 5 | `anchor` | pendulum | An anchor is paired with that wheel, and the wheel is not driven backwards. |
| 6 | `swing` | — | The clock is running. |
| 7 | `seconds` | hand | A second hand sits on an arbor turning once per 60 s, clockwise. |
| 8 | `minutes` | hand | A minute hand: once per 3600 s, clockwise. |
| 9 | `hours` | sleeve | An hour hand: once per 43200 s, clockwise, coaxial with the minute hand. |
| 10 | `dial` | dial | An hours dial is centred within 1 mm of the minute hand's arbor. |
| 11 | `regulate` | — | The measured rate is within ±5 s/day. `null` until 8 periods are measured. |

Speeds match within 2%. Coaxial means centres within 0.5 mm.

### What each step explains

Every ask has a reason the player can read before acting.

| Step | The "why" it gives |
| --- | --- |
| `power` | A clock has no battery: energy is stored by lifting a weight. |
| `stage1` | The weight is spent in a second. Gears trade force for speed. |
| `train` | Why ×300: the weight must last a day. Quotes how long the player's own train would last. Introduces layers. |
| `escwheel` | Nothing sets the speed yet. The fast end is where the push is gentle enough to be held. |
| `anchor` | The wheel needs a gatekeeper with a pace of its own: a pendulum. |
| `swing` | A clock can keep a swing going but cannot start one. |
| `seconds` | Nobody reads time off a wheel. One tooth per swing gives round turn times. |
| `minutes` | A second hand starts over every minute. The train can count as well as carry power. |
| `hours` | Two hands on one centre need two speeds: that is what a sleeve is for. |
| `dial` | Hands need marks to be read against. |
| `regulate` | What Rate means, and that only the pendulum's length sets the pace. |

## Rules

### GUIDE-2 Reference stages

- `buildClock(n)` is the bench as it stands once step `n` is done. `buildClock()` is the finished clock.
- For every `n` from 1 to 11: exactly steps 1…n are done, with no collision and no jam.
- An empty world has no step done.
- Presets: *Guided build* and *Empty bench* start empty. *Finished clock* is complete.

### GUIDE-3 Function, not recipe

- A train with other tooth counts (for example 10 × 9 × 8) passes the same steps.
- A hand on an arbor with the wrong speed does not count.

### GUIDE-4 Step 2 has no minimum ratio

- A drum alone: not done. Hint: the arbor carries no gear.
- A gear on the drum's arbor alone: not done. Hint: mesh a smaller gear.
- Big drives small, any ratio: done. The insight quotes the ratio built.
- Small drives big: not done. Hint: the driven gear needs fewer teeth.
- Two gears on different layers: not done. Hint: they pass over each other, put them on the same layer.

### GUIDE-5 Escape wheel placement

- The escape wheel must sit on the **fastest** arbor. There is no hidden minimum speed: on a short train, its fastest arbor passes.
- On any slower arbor it does not count. The hint quotes both speeds and says it belongs at the fast end.

### GUIDE-6 Backward wheel

- With the train driving the wheel backwards, step 5 is not done. The hint says to flip it.

### GUIDE-7 Running

- Not running: pendulum at rest, bob held, weight on the floor, or a stalled clock.
- With the weight on the floor the guide stays on step 6 and says to wind up. It never falls back to step 5.

### GUIDE-8 Hands

- Wrong direction: not done. Hint: flip the drum and the escape wheel.
- Hand on an arbor outside the train: not done. Hint says so.
- No hand yet: the hint names the arbor that already has the right speed, or the closest one.
- Period follows the escape wheel's teeth: 20 teeth on a 2 s pendulum is 40 s per turn.

### GUIDE-9 Hour hand

- Right speed and direction but off-centre: not done. Hint: it must share the minute hand's centre.
- One gear pair instead of two: wrong direction. Hint: use two pairs.
- The drum also turns once in 12 h. It is never offered as a candidate.

### GUIDE-10 Dial

- Must be an hours dial, centred on the minute hand's arbor. A seconds dial or an off-centre dial does not count.

### GUIDE-11 Regulation

- Before 8 measured periods the check returns `null`.
- The textbook 993.6 mm pendulum fails: about 21 s/day slow. The hint says to shorten it.

### GUIDE-12 Regression

- Removing the pendulum, the dial, the sleeve, a hand or everything sends `first` back to the matching step.

### GUIDE-13 Guide position

State: `{ on, help, shown, done }`.

- `on`: guide text visible. `help`: help level asked for on this step (`HELP.none`, `.hint`, `.how`). `shown`: index of the step on screen, `STEPS.length` when finished. `done`: last evaluation.
- `evaluate(world, c, prev)` returns `{ a, done, first }`. Where a check returns `null`, the previous answer stands. `first` is the first step not done, or −1.
- `track(g, ev)` folds an evaluation into the position:
  - a step that came undone pulls `shown` back to it;
  - with hints on, `shown` never moves forward by itself;
  - with hints off, `shown` follows `first`.
- `next(g)` moves **one** step forward, never past the first unfinished step, and resets `help` to none.

### GUIDE-14 The ×300 target is explained

- `lastHours(12)` on the reference drum is about 1.1 h. `lastHours(300)` is between 24 h and 36 h: "wind it once a day".
- The `train` step's why quotes the run time of the train the player has built so far.
- The goal states the 300× target. The progress line and the insight quote the current ratio and run time.

### GUIDE-15 Help levels

- `moreHelp(g)` raises `help` by one level: none → hint → how. It stops at how.
- A saved position without `help` counts as none.

### GUIDE-16 Beginner disclosure

- `toolsFor(g)` is the set of tools introduced by the steps up to `shown`. An empty bench offers only the drum.
- Each step's own tool is on screen when the step opens. By the end every palette tool has been introduced.
- `reached(g, id)` is true once `shown` is at or past step `id`.
- Steps before `train` never mention layers: the layer picker is not on screen yet.

## Help Levels

One button, one level per click. Each level adds to what is on screen.

| Level | The player sees |
| --- | --- |
| Hints off (expert mode only) | Progress bar and the step title. |
| Default | Why, goal, live progress line, highlighted tool. |
| Give me a hint | Plus the hint. |
| Show me how | Plus the recipe and pointers on the bench. |
| Do it for me | The bench is replaced by `buildClock(shown + 1)`. Undo restores it. |
| Finished model | `buildClock()`, all steps done. |

## Reference Clock

| Stage | Adds |
| --- | --- |
| 1 | Drum and 5 kg weight |
| 2 | Great wheel 96 → centre pinion 8 (×12) |
| 3 | Centre wheel 64 → pinion 8 (×8), third wheel 60 → escape pinion 8 (×7.5). Total ×720. |
| 4 | 30-tooth escape wheel |
| 5 | Anchor and 993.6 mm pendulum, at rest |
| 6 | Pendulum pulled aside: it runs |
| 7 | Second hand on the escape arbor |
| 8 | Minute hand on the centre arbor |
| 9 | Motion work 10 → 30 and 8 → 32, sleeve, hour hand |
| 10 | Hours dial and a small seconds dial |
| 11 | Pendulum at 993.1 mm, hands set to 10:08 |

## Changing the Guide

- Adding or reordering a step: update `STEPS`, the stages in `buildClock`, `FULL`, and this table.
- GUIDE-2 fails until stages and steps agree again.
- A how-to must stay buildable. EDIT-9 follows the recipes click by click; update it with them.
- State every numeric target in the goal text. Do not gate a step on a hidden number.
- Give every step a `why`. If a number or a control appears in a step, the why or the goal says what it is for.
- Keep `goal` free of instructions. The idea goes in `hint`, the clicks in `how`.
- A text is changed in every language file at once. I18N-1 fails if a key, a blank or a tag is missing in one of them; the meaning is checked by reading.
- A step may only lean on controls that beginner mode shows by then. See [editor.md](editor.md), "Modes".
