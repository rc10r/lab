# Guided Build

Learning the clock goal by goal.

## What & Why

- A chain of goals that takes the player from an empty bench to a regulated clock.
- Each goal introduces one idea. The player meets the problem before the solution.
- Each goal says **why** it is needed before asking for anything. It says **what** to reach, not how.
- The player chooses how much help they get, one level at a time. They can never be stuck for good.

## The Goals

| # | Goal | The idea |
| --- | --- | --- |
| 1 | Hang a weight | Energy source. It is spent in a second. |
| 2 | Trade force for speed | A big gear driving a small one turns it faster. |
| 3 | Make it last a day | Ratios multiply. ×300 between drum and last wheel is what a day of running takes. The train runs away: fast is not regulated. |
| 4 | A wheel made to be caught | The escape wheel, on the fastest arbor. |
| 5 | Catch the wheel | The anchor locks the whole train. |
| 6 | Give it a heartbeat | The pendulum releases one tooth per swing. |
| 7 | Count the seconds | Swing time × teeth = one turn per minute. |
| 8 | Count the minutes | The train also counts. |
| 9 | Count the hours | Motion work and a sleeve: 12:1 back onto the centre. |
| 10 | Give it a face | A dial to read it. |
| 11 | Make it keep time | Regulate the pendulum to within ±5 s/day. |

## User Stories

1. As a new player, I want to start from nothing with one clear goal, so that I know what to do first.
2. As a player, I want a goal to pass when my mechanism does the job, so that my own design counts.
3. As a player, I want to know what is missing, so that I can find the next move myself.
4. As a player, I want an explanation of what I just saw, so that the step makes sense.
5. As a stuck player, I want a nudge before the full answer, so that I can still find it myself.
   As a stuck player, I want to see how, so that I can do it with help.
6. As a stuck player, I want the game to do the step, so that I can move on.
7. As an impatient player, I want the finished clock at once, so that I can explore it.
8. As an experienced player, I want to hide the hints, so that I can solve it alone.
9. As a player who broke something, I want the guide to notice, so that I know what to repair.
10. As a player, I want to know why a step is needed before I do it, so that I am not following orders.
11. As a beginner, I want the screen to show only what I have been introduced to, so that I am not lost among controls.

## Acceptance Criteria

1. **Start.** Given a first visit, when the page opens, then the bench is empty and goal 1 is shown with its tool highlighted. *(GUIDE-2; highlight manual)*
2. **Function, not recipe.** Given a goal, when any build achieves its effect, then the goal passes, whatever the tooth counts or layout. *(GUIDE-3, GUIDE-4)*
   Given goal 2, when a smaller gear meshes with the gear on the drum's arbor, then it passes. No minimum ratio. *(GUIDE-4)*
   Given a goal with a numeric target, then the target is stated in the goal text. *(GUIDE-1, by review)*
3. **What is missing.** Given an unfinished goal, when the bench changes, then a line under the goal says what the bench does now and what is still wrong. *(GUIDE-4 to GUIDE-11)*
4. **Explanation.** Given a goal that just passed, then the guide shows what happened and waits for Next. Next moves one goal at a time. *(GUIDE-13)*
   Where it helps, the explanation quotes the numbers the player actually built. *(GUIDE-4)*
5. **Hint, then how-to.** Given an unfinished goal, when I press *Give me a hint*, then I get the idea without the recipe. When I press *Show me how*, then I get a concrete recipe and a pointer on the bench. Only then is *Do it for me* offered. *(GUIDE-15; buttons and pointer manual)*
   Following the recipes, click by click, builds a finished clock. *(EDIT-9)*
6. **Do it for me.** Given an unfinished goal, when I press *Do it for me*, then the bench becomes a working build up to that goal, and Undo restores mine. *(GUIDE-2; undo manual)*
7. **Finished model.** Given any state, when I press *Load the finished clock*, then a complete, regulated clock is loaded and every goal is done. *(GUIDE-2, CLOCK-8)*
8. **Hints off.** Given expert mode and hints hidden, then only the progress bar and the current goal's title show, and the guide keeps score silently. *(GUIDE-13; display manual)*
9. **Regress.** Given a finished goal, when a later change undoes it, then the guide returns to that goal. *(GUIDE-12, GUIDE-13)*
   Given a clock whose weight reached the floor, then the guide asks to wind up. It does not blame the anchor. *(GUIDE-7)*
10. **Start over.** Given any state, when I press *Start over*, then the bench is empty and goal 1 is shown. Undo brings the previous bench back. *(manual)*
11. **Why.** Given any unfinished goal, then its reason is on screen above the goal, without asking. *(GUIDE-1)*
    Given goal 3, then the reason says how long the weight would last with the train I have built, and that a day takes about ×300. *(GUIDE-14)*
    Given goal 4, then the escape wheel passes on the fastest arbor of my train, with no hidden minimum. *(GUIDE-5)*
12. **Beginner disclosure.** Given beginner mode, when a goal opens, then the tool it introduces appears in the palette, and nothing introduced later is shown. *(GUIDE-16, STATIC-6)*
    Given beginner mode, then no goal's text relies on a control that is not on screen yet. *(GUIDE-16 for layers; otherwise by review)*

## Design Notes

- The guide never moves forward by itself while hints are on. The explanation is the reward.
- Checks may answer "cannot tell yet". The rate needs several swings to measure. The last answer stands meanwhile.
- A goal's target must be reachable from its how-to. The how-to recipes build on each other.
- The reason comes before the ask. A number in a goal (×300, ±5 s/day, once a minute) is always explained by what it buys.
- Help is a ladder: reason and goal, then a hint, then the recipe, then the step done. Each rung is one click, so the player takes only what they need.
- The guide knows only the clock. New builds reuse the workflow with their own goals.
