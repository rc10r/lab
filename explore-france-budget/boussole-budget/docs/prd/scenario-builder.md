# Constructeur de scénario

## What & Why

- Lets visitors combine levers from all pockets into one recovery plan.
- A persistent meter shows the deficit after the scenario versus a chosen target.
- Shows who bears the effort, not only how much it yields.
- Turns abstract debate into concrete trade-offs.

## User Stories

1. As a visitor, I want to pick a target (3 % deficit or stabilise debt), so that I know the effort needed.
2. As a visitor, I want a meter always visible, so that I see progress while adjusting any lever.
3. As a visitor, I want first-year and long-term effects shown separately, so that slow levers (legal age) are not misread.
4. As a visitor, I want to toggle macro effects, so that I see how the economy may dampen or amplify results.
5. As a visitor, I want a breakdown of the effort by group (retirees, workers, firms, well-off households, public spending), so that I judge fairness.
6. As a visitor, I want to share my scenario by link, so that others see exactly what I built.
7. As a visitor, I want to reset or load presets, so that I start from known proposals.

## Acceptance Criteria

1. Given a target, when selected, then the required effort in Md€ updates and states its formula.
2. Given any lever change, when applied, then the meter, contribution chart and burden split update within 100 ms.
3. Given a slow lever, when active, then its long-term and first-year values both display and are labelled.
4. Given the macro toggle, when on, then each lever's effect uses its documented coefficient, and the toggle state is visible in the meter.
5. Given active levers, when the burden split renders, then shares sum to 100 % and each group links to its levers.
6. Given a shared link, when opened in a fresh browser, then all lever values, target and toggles are restored exactly.
7. Given "reset", when clicked, then all levers return to neutral and the meter shows zero effort found.

## Design Notes

- Levers add independently in the MVP. Interactions are flagged as a known limit.
- The scenario state is encoded in the link, not stored on a server.
- No score or grade for scenarios.
