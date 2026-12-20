# Simulation

Spec for `src/sim.js`. Tests: `test/model.test.mjs` (SIM-n) and `test/sim.test.mjs` (CLOCK-n).

## Conventions

- Positions in millimetres. **y points down**, like the screen. Gravity is +y.
- Angles in radians. **Positive is clockwise** on screen.
- Physics runs in SI units internally.
- Time advances in fixed steps of `DT` = 1 ms. `world.time = world.tick × DT`.

## Constants

| Name | Value | Meaning |
| --- | --- | --- |
| `G` | 9.80665 m/s² | Gravity |
| `DT` | 0.001 s | Physics step |
| `MODULE` | 2.5 mm | Pitch diameter = `MODULE × teeth` |
| `MESH_TOL` | 0.5 mm | Centre-distance error accepted for a mesh |
| `ANCHOR_TOL` | 1.5 mm | Pivot-distance error accepted for an anchor |
| `LAYERS` | 6 | Depth layers, 0 (back) to 5 (front) |
| Lock half-angle | 1.5° | Pendulum angle over which a pallet's impulse face acts |
| Pivot friction | 2e-5 N·m dry, 2e-5 N·m·s viscous | Per rotor. Tuned, not measured. |
| `HAND_PERIOD` | 60 / 3600 / 43200 s | One turn of a second / minute / hour hand |

## API

| Function | Purpose |
| --- | --- |
| `emptyWorld()` | A new, empty world. |
| `mkGear`, `mkEscape`, `mkDrum`, `mkHand` | Create a part. Takes ids from the world. |
| `addRotor(w, x, y, parts, host)` | Add an arbor, or a sleeve when `host` is given. |
| `mkPendulum`, `mkDial` | Add a pendulum or a dial. |
| `moveRotor`, `removeRotor` | Move or delete an arbor together with its sleeve. |
| `compile(world)` | Analyse the bench. Call after every edit. |
| `step(c, n)` | Advance `n` steps. |
| `sync(c)` | Write angles and speeds back to the rotors. Call before reading or drawing. |
| `readClock(world)` | The time the hands show. |
| `clockStats(c)` | Swing, period and rate of the first escapement. |
| `onFloor(drum)` | Is the weight resting on the floor? For hints and messages. |
| `pitchR`, `tipR`, `escGeom`, `circleIntersections` | Geometry. |

## Rules

### SIM-1 Geometry

- Pitch radius of a gear is `MODULE × teeth / 2`. Two gears mesh at the sum of their pitch radii.
- `escGeom(teeth)` gives the escape wheel and anchor geometry:
  - tip radius `R = 1.2 × teeth` mm
  - the anchor spans `round(teeth/4 − 0.5) + 0.5` teeth
  - pivot distance `D = R / cos(alpha)`, with `alpha` half the spanned angle
  - one beat advances the wheel by half a tooth pitch `h`; the impulse face covers `0.75 h`
- For 30 teeth: 7.5 teeth spanned, `alpha` = 45°, `D` ≈ 50.91 mm.

### SIM-2 Meshing

- Two gears mesh when they are on different rotors, on the **same layer**, with centre distance within `MESH_TOL` of the mesh distance.
- Closer than that, on the same layer, is a **collision**.
- Gears on different layers never interact.
- Only gears mesh. Escape wheels, drums and hands do not.

### SIM-3 Gear trains

- A mesh ties two rotors: speed ratio `−teethA / teethB`. Each mesh reverses direction.
- Rotors connected by meshes form a **group** with one degree of freedom, `q`.
- Each rotor has a ratio `k` to its group: `angle = angle₀ + k × q`.
- Rotors that share no mesh are independent.

### SIM-4 Jams

- A group with a collision is jammed (`'collision'`).
- A group whose meshes imply two different ratios for one rotor is jammed (`'ratio'`). Three gears in a ring do this.
- A jammed group does not move, whatever drives it.

### SIM-5 Sleeves

- A sleeve is a rotor whose `host` is an arbor's id. It sits at the host's position.
- It turns independently of its host. Only gears connect them.
- Moving either moves both. Removing the arbor removes the sleeve. Removing the sleeve leaves the arbor.

### SIM-6 Drive, friction and inertia

- A hanging weight applies torque `dir × mass × G × radius` to its drum.
- `cordOut` grows as the drum turns in its `dir`. At `drop` the weight is on the floor and drives nothing.
- Setting `cordOut = 0` winds the weight up.
- Each rotor adds inertia, dry friction and viscous friction to its group, **reflected through its ratio**: inertia and viscous drag by `k²`, dry friction by `|k|`.
- Consequence: every speed-up stage slows the whole train. At terminal speed, torque = dry friction + viscous drag × speed.
- On `compile`, a group's speed is its members' momentum over its inertia. A train that was turning keeps its speed. A part just meshed in shares momentum; it does not jump to the train's speed.

### SIM-7 Pendulum

- A point mass on a rigid rod: `θ'' = −(G/L) sin θ − (ω₀/Q) θ'`. Full `sin θ`, so wide swings are slower.
- Small swings have period `2π√(L/G)`. Amplitude decays as `exp(−ω₀ t / 2Q)`.
- A pendulum with `held = true` does not move. The editor sets it while the bob is dragged.
- Each upward zero crossing records a period. The last 16 are kept in `periods`. `amp` is the peak of the last swing.

### SIM-8 Pairing an anchor

- A pendulum pairs with an escape wheel when its pivot is within `ANCHOR_TOL` of distance `D` from the wheel's centre.
- One pendulum serves one wheel. The closest fit wins.
- The anchor may sit at any angle around the wheel.

### SIM-9 Escapement

- Deadbeat anchor, modelled as a one-sided contact between a tooth and a pallet.
- Even beats use the entry pallet, odd beats the exit pallet.
- A pallet has a **dead face** (holds the wheel, pendulum free) and an **impulse face** (the tooth pushes the pendulum as it slides off).
- Contacts are solved with inelastic impulses. Then positions are corrected so the tooth never enters the pallet.
- One tooth passes per full swing.
- Each impact above a small speed pushes `{ parity, v }` to `c.events` (at most 64 pending). The app turns them into ticks.
- A wheel pushed backwards is stopped after 0.3 beat. `esc.backward` is true **only while the train drives it that way**. A pendulum nudging an undriven wheel back does not set it. The flag is steady, not flickering.
- Flipping both the drum and the escape wheel gives a working clock that runs anticlockwise.

### SIM-10 Read-outs

- `readClock` returns `{ hour, min, sec }`, with `null` for missing hands, or `null` with no hands at all.
- It honours each hand's `offset`. Near the top of the hour, the hour is read with the minute hand's help.
- `clockStats` returns `null` without an escapement. `period` and `rate` are `null` before two measured periods.
- `rate` is seconds gained per day: time shown per real second, from the measured period and the train ratio. It uses the minute hand, else second, else hour.

### SIM-11 Determinism

- The same world stepped the same number of times gives bit-identical results.
- Results do not depend on how steps are batched.
- Recompiling a running bench does not disturb it.

## Emergent Behaviour

Nothing below is coded directly. These are the acceptance tests of the physics.

| Id | Behaviour of the reference clock |
| --- | --- |
| CLOCK-1 | Ratios: escape wheel 60× the minute arbor, minute 12× the hour, drum 12× slower than the minute arbor and reversed. |
| CLOCK-2 | From 10:08 it shows 10:18 after 600 s. Swing between 2° and 6°. |
| CLOCK-3 | The swing settles: energy from the weight equals energy lost. |
| CLOCK-4 | A pendulum at rest stays at rest and the wheel stays locked. |
| CLOCK-5 | Without an escapement the train runs away and the weight drops. |
| CLOCK-6 | With a 0.3 kg weight the swing decays below the unlocking angle. |
| CLOCK-7 | The weight stops at the floor and the train comes to rest. |
| CLOCK-8 | The finished clock (993.1 mm pendulum) runs within ±5 s/day. |

Measured values, for orientation: period ≈ 2.0005 s, swing ≈ ±3.63°. The textbook 993.6 mm pendulum runs about 21 s/day slow, as circular error predicts.

## Step Order

Inside `step`, each 1 ms:

1. Forces to velocities: drive torque, viscous drag (implicit), dry friction, pendulum gravity and damping.
2. Escapement contacts: backward stop, then impulse and position correction.
3. Velocities to positions: group coordinate, cord, pendulum angle, period measurement.

## Known Limits

- No backlash, tooth friction or torque limits.
- Friction is one constant per rotor, whatever its size or load.
- Cord, weight and floor are not bodies. A weight cannot swing or bounce.
- One escapement geometry: the deadbeat anchor.
