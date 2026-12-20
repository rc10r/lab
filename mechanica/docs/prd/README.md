# Mechanica — Product Requirements

Last updated: 2026-12-08

## Table of Contents

Feature PRDs:

- [Workbench](./workbench.md) — parts, assembly and the live simulation
- [Guided build](./guided-build.md) — learning the clock goal by goal

Specs:

- [Architecture](../specs/architecture.md)
- [Simulation](../specs/simulation.md)
- [Guide](../specs/guide.md)
- [Editor](../specs/editor.md)

## Elevator Pitch

Mechanica is a browser game where you build real mechanisms from parts and learn how they work by watching them run.

## Problem & Mission

- Most people have never seen why a mechanical clock ticks.
- Videos and diagrams explain it. They do not let you try, fail and fix.
- Mission: let anyone assemble a working mechanism and understand each piece by its effect.
- The simulation must be honest. Behaviour emerges from physics, never from scripts.
- The clock is the first bench. Fluids, gas and heat come later, up to a heat pump.

## Target Audience

- Curious adults and teenagers who like to tinker.
- No physics or engineering background assumed.
- Their job: "show me why it works, and let me break it".

## Goals & Non-Goals

**Goals**

- A player with no prior knowledge builds a running clock from an empty bench.
- Every part shows its effect the moment it is placed.
- The finished clock keeps time within ±5 s/day, by the player's own regulation.
- A player always knows why a step is asked of them, and still works out the how alone.
- A player can always get unstuck: a hint, a how-to, the next step done for them, or the finished model.
- A beginner sees only what they need for the step at hand. An expert sees everything.
- Zero install, for the player and for whoever serves the page: clone and run. No account.
- Playable in English and in French, switched at any moment without losing the bench.
- The codebase stays small enough for one person to hold in their head.

**Non-Goals**

- Not a CAD tool. No free-form part design, no export to manufacture.
- Not a 3D modeller. The mechanism is planar and depth is six layers. The 3D view shows those layers; it does not let parts be placed at arbitrary depths.
- No tooth-level contact physics. A mesh is an ideal ratio.
- No multiplayer, accounts, scores or cloud saves.
- No mobile-first layout in the MVP.

## User Roles

| Role | Description | Access |
| --- | --- | --- |
| Player | Anyone who opens the page | Everything. There is only one role. |

## Primary User Journeys

**1. Learn the clock (guided)**

1. Open the page to an empty bench, one part to pick, and a first goal with its reason.
2. Read why, work out how, place parts, watch what happens, read what just happened.
3. Each goal brings the tools and settings it needs onto the screen.
4. End with a regulated three-hand clock that you built.

**2. Get unstuck**

1. Read the live feedback under the goal.
2. Ask for a hint. Still stuck: ask for the how-to. Still stuck: let the game do the step.
3. Continue from there, or undo to get your own bench back.

**3. Experiment (free)**

1. Switch to expert mode. Load the finished clock or an empty bench.
2. Change a weight, a tooth count, a pendulum length.
3. Watch the read-outs to see what the change did.

**4. See how it is stacked**

1. Look at the bench in 3D and turn it.
2. See which wheels share a layer, which share an arbor, and what passes over what.

## Design Principles

**Emotional thesis.** Feels like a quiet clockmaker's bench: brass, patience, and the small joy of the first tick.

**UI Principles**

- Show, then tell. The mechanism reacts first; the explanation follows.
- Judge function, not recipe. Any build that does the job passes.
- State the target. Never gate a step on a number the player was not given.
- Say why, not how. Every ask comes with its reason. The method is the player's to find, and help comes one level at a time.
- Show a control when it means something. A beginner's screen grows with what they have learnt.
- Nothing is a dead end. Every state has a visible way forward and an undo.
- Real units. Millimetres, kilograms, seconds, so numbers mean something.

**Voice & Tone**

- Plain. Onboarding: "A clock needs energy, and it has no battery."
- Curious. Success: "Tick… tock. The pendulum sets the pace, the weight pays for it."
- Practical. Error: "Jammed — the highlighted gears overlap on the same layer. Move one, or put it on another layer."

**Accessibility**

- Contrast meets WCAG AA for text and controls.
- Every panel control is a native, keyboard-reachable element.
- Motion in the interface respects `prefers-reduced-motion`.
- Known gap: placing and dragging on the canvas needs a pointer. See Risks.

## Phased Roadmap

**MVP — the clock bench (built)**

- Workbench with gears, escape wheel, anchor and pendulum, drum and weight, hands, sleeve, dial.
- Live simulation with read-outs: period, swing, rate.
- Guided build in eleven goals, each with its reason, then hint, how-to, do-it-for-me and the finished model.
- Beginner and expert modes.
- English and French.
- A 3D view of the bench beside the flat one (on trial: branch `feat/3d-view`).
- Local save and undo.

**V1 — more mechanisms**

- New parts: springs, ratchets and clicks, levers, cams, a fly or governor.
- More guided builds that reuse the same workflow.
- A bench picker and shareable benches.
- Touch support.

**V2+ — beyond mechanics**

- Fluids: pipes, pumps, pressure.
- Gas and heat: compression, expansion, heat exchange.
- Target build: a working heat pump or fridge cycle.

## Risks & Open Questions

Ranked by impact.

1. **Physics scope.** Fluids and heat need a different solver than gear trains. How do the domains share one bench?
2. **Guide authoring cost.** Each new build needs goals, checks and staged reference models. Does the current format scale?
3. **Canvas accessibility.** There is no keyboard path for placing parts. What is the minimum acceptable alternative?
4. **Tuned constants.** Pivot friction is one constant per arbor. It gives the right behaviour, not measured values.
5. **Untested layer.** The canvas editor and both renderers have no automated tests. They rely on a manual checklist.
6. **Is 3D the right default?** It makes layers obvious, but placing parts through a tilted camera is less direct than on a flat drawing. Open until players have tried both.
7. **First dependency.** three.js is vendored so the project stays clone-and-run (decided 2026-12-07). The cost is 2.1 MB in the repo and updates by hand. Revisit if a second library is ever needed.
8. **Translation quality.** Tests prove that every language has every text, not that it reads well. The French was written with the English, and has not been read by a clockmaker.
9. **Performance at 600×.** Measured headless, not yet at a real 60 fps in a visible tab.
