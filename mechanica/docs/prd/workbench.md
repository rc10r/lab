# Workbench

Parts, assembly and the live simulation.

## What & Why

- A bench where parts are placed, connected and edited while the simulation runs.
- The player learns from cause and effect. So every change must show its result at once.
- Assembly must be forgiving. Parts snap into the positions where they work.
- The bench can be seen flat, or in 3D. In 3D the layers are real distances, so it is plain which wheels can mesh and which pass over each other.
- A beginner's screen is sparse and grows with the guide. An expert's screen has everything.

## Parts

| Part | What it does |
| --- | --- |
| Arbor | A shaft. Everything mounted on it turns together. Created by placing a part on empty bench. |
| Gear | Meshes with gears on the same layer. Tooth count sets the ratio. |
| Escape wheel | A wheel whose teeth an anchor can stop and release. |
| Anchor + pendulum | Lets one tooth pass per swing. The pendulum sets the pace. |
| Drum + weight | The energy source. The weight pulls a cord wound on the drum. |
| Hand | Shows the angle of its arbor: second, minute or hour. |
| Sleeve | A tube turning freely around an arbor. Lets two hands share a centre. |
| Dial | A face to read the hands against. Decorative. |

## User Stories

1. As a player, I want to place a part with one click, so that building is quick.
2. As a player, I want gears to snap into mesh, so that I never fiddle with distances.
3. As a player, I want to see the mechanism move as soon as it can, so that I learn what each part does.
4. As a player, I want to change a part's numbers, so that I can experiment.
5. As a player, I want clear feedback when my build cannot work, so that I can fix it.
6. As a player, I want read-outs of what the clock does, so that I can judge my changes.
7. As a player, I want to undo any change, so that experiments are safe.
8. As a player, I want my bench to be there when I come back, so that I never lose work.
9. As a player, I want to speed up time, so that slow effects become visible.
10. As a player, I want to see depth, so that I understand why gears go on different layers.
11. As a beginner, I want a simple screen, so that I can concentrate on the fundamentals.
12. As an expert, I want every setting and read-out at hand, so that I can experiment freely.
13. As a French speaker, I want the bench in my language, so that the explanations teach me instead of slowing me down.

## Acceptance Criteria

Each criterion names the automated test that covers it, or is marked *manual*.

1. **Placing.** Given a selected tool, when I click empty bench, then the part appears there on a new arbor. When I click an existing arbor, then the part is mounted on it. *(EDIT-1)*
2. **Snapping.** Given a gear tool, when the cursor is near the rim of a same-layer gear, then the preview sits at the exact mesh distance. Near two gears, it sits where it meshes with both. *(EDIT-2)*
   Given the anchor tool, when the cursor is near an escape wheel, then the pivot snaps to the working distance. *(EDIT-4)*
3. **Live.** Given a drum on the bench, when the simulation runs, then the weight falls and turns everything geared to it, with speeds set by the tooth ratios. *(SIM-3, SIM-6, CLOCK-5)*
4. **Editing.** Given a selected part, when I change a field in the inspector, then the mechanism responds without a reset. *(manual; SIM-11 covers recompiling mid-run)*
5. **Feedback.** Given gears that overlap on a layer, or a gear loop with conflicting ratios, when the bench updates, then the train stops and a message says why. *(SIM-4; message manual)*
   Given a train that drives the escape wheel backwards, then the wheel is held and a message says how to flip it. *(SIM-9; message manual)*
6. **Read-outs.** Given a running clock in expert mode, when I look at the top bar, then I see elapsed time, the time shown by the hands, the period, the swing and the rate in s/day. *(SIM-10, CLOCK-2)*
7. **Undo.** Given any change to the bench, when I press Undo or Ctrl/⌘ Z, then the bench and the guide return to the state before it. *(manual)*
8. **Persistence.** Given a bench, when I reload the page, then the same bench and guide position come back, and a running clock keeps running. *(EDIT-8; storage manual)*
9. **Time.** Given a running bench, when I pick 10×, 60× or 600×, then simulated time advances at that multiple, or as fast as the machine allows. *(manual)*
10. **Honest physics.** Given the reference clock, when it runs, then the tick, the steady swing and the rate emerge from the physics. Nothing is scripted. *(CLOCK-2 to CLOCK-8)*
11. **3D view.** Given the 3D view, then each layer sits at its own depth, with visible air between layers, and every arbor is a rod just long enough for what it carries. *(VIEW-1, VIEW-2)*
    Given the 3D view, when I turn the camera, then I can look between the layers. *(manual)*
    Given the 3D view and a tool, when I click the end of a rod, then the part mounts on that arbor. Elsewhere it lands on the tool's own layer, and snaps as in the flat view. *(VIEW-4, VIEW-6; EDIT-1, EDIT-2 for the shared rules)*
    Given the 3D view, when I click, then I pick what I see in front. *(VIEW-5)*
    Given a fresh clone and any static server, then the 3D view works with nothing to install. *(STATIC-7)*
    Given no WebGL, then the flat view is shown and a message says so. *(manual)*
12. **Layers made visible.** Given a gear being placed, or a layer pointed at in the picker, then that layer stands out and the others fade, in both views. *(manual)*
13. **Same bench, either view.** Given a bench, when I switch between 2D and 3D, then nothing about the mechanism changes. *(manual; the model has no depth of its own)*
14. **Beginner mode.** Given beginner mode on an empty bench, then the palette offers the drum only, and the top bar only play and undo. *(GUIDE-16, STATIC-6)*
    Given beginner mode, when the guide reaches a step, then the tools, settings and read-outs listed for it in the editor spec appear. *(STATIC-6; list by review)*
    Given the page before any script has run, then it is already in its beginner layout. *(STATIC-6)*
15. **Expert mode.** Given expert mode, then every tool, setting and read-out is shown regardless of the guide, and hints can be hidden. *(manual)*
    Given a switch of mode, then the bench and the guide position do not change, and the choice is remembered. *(manual)*

16. **Language.** Given the bench in any state, when I pick *EN* or *FR*, then every text on the page is in that language, and the bench, the guide step and the running clock are unchanged. *(I18N-1, I18N-5, I18N-6, STATIC-8; in-place switch manual)*
    Given French, then decimals are written with a comma. *(I18N-4)*
    Given a first visit, then the page opens in my browser's language if it is one of ours, otherwise in English. Afterwards it opens in the language I last chose. *(I18N-3; storage manual)*

## Design Notes

- Depth is six layers. Layer 1 is the back. Gears on different layers pass over each other.
- The 3D view is a way of looking, not a second model. The drum hangs behind the first layer and the pendulum behind the drum, as in a real longcase clock; dial and hands are in front.
- Beginner mode hides a control until the guide has given it a meaning. A control with no step (drum radius, bob mass, the period read-out) is expert-only.
- The weight rewinds itself during the guided build until an escapement exists. Otherwise the bench goes dead in a second.
- Fitting an anchor stops the train first, as a hand would. The player should see the clock lock, not get kicked into motion.
- Hands can be slipped to 12:00 without touching the train, like setting a real clock.
- French uses the clockmaker's words where they exist (rouage, échappement, ancre, lentille, canon, marche, minuterie), each explained the first time, as the English does with arbor and sleeve.
- Pointer only for now. Keyboard covers play/pause, undo, delete, flip, wind and cancel.
