# Poches budgétaires

## What & Why

- One page per block shown on the overview ("pocket"): pensions, health, public payroll, local government, business aid, tax breaks, top wealth.
- Reached by selecting a block on the overview. A way back to the blocks is always visible.
- Each page explains who receives or pays what, backed by statistics.
- Each page holds that area's levers, costed and linked to the scenario.
- Pensions are built first and in depth: the biggest item (422 Md€, 14.1 % of GDP).

## Pensions page — required content

- **Key figures:** spending, retirees, average pension, system balance and projection.
- **Lens A — household income per person:** retirees and pension mass by bracket of household income per person (pensions, work and asset income, before tax and before measures, divided by household size). Built on a synthetic retiree population that keeps the official individual-pension distribution, so measures on individual pensions keep their costing.
- **Lens B — household living standard:** retirees by living-standard quintile, income composition (pensions, assets, work, benefits).
- **Charts show results, not a before/after toggle:** every chart draws the situation after the active measures, the removed part hatched (added part hatched green), and a magnified row of the change. Lens A totals equal the sum of the matching measures in the meter.
- **Lens comparison:** explicit statement of where the two lenses disagree.
- **Contributory context:** pensions are deferred contributions; legal constraints apply.
- **Levers:** indexation (one year or repeated up to 5 years), contribution on high pensions, rebalancing by living-standard group, retirees' CSG and CRDS, 10 % tax allowance, legal age, required contribution period, lifting the 2023 suspension, penalty rate and full-rate age, survivor pensions, equal pay, funded pillar, contribution rates, public-sector scheme rules.
- **Documented measures vs direct hypotheses:** measures taken from proposals are shown apart from direct hypotheses, which are not proposed by anyone: a % change per household-income bracket (−100 % to +50 %, each bracket configurable) and a cap on each pension. Hypotheses apply to what is left after the other measures, so nothing is counted twice; their tax and CSG returns use household income. Each has a persona rule.
- **Temporary or unquantified effects:** measures whose effect fades (suspension: 2028–2032; equal pay: zero after 2040) are counted at their ≈ 2030 value and say so. Measures with no public costing (full-rate age) show « non chiffré », never 0 €.
- **Proposals:** each party, think-tank or institution proposal maps to lever settings where possible and lists what the simulator does not model.

## User Stories

1. As a visitor, I want to see how pensions are distributed, so that I know who gets how much.
2. As a visitor, I want to see which retirees already live well and from what income, so that I can judge targeting.
3. As a visitor, I want each lever to show yield, net effect, and people affected, so that I weigh it fairly.
4. As a visitor, I want lever thresholds drawn on the distribution chart, so that I see who is above them.
5. As a visitor, I want presets matching measures under debate (e.g. PLFSS 2027), so that I can test real proposals.
6. As a visitor, I want the same page structure for every pocket, so that I can compare areas.

## Acceptance Criteria

1. Given the pensions page, when it loads, then both lenses render with sources, status tags and data tables.
2. Given the lens comparison, when displayed, then it states at least one figure from each lens and their gap.
3. Given any lever, when set to a non-neutral value, then gross saving, net effect on the balance and number or group affected are displayed.
4. Given an indexation or contribution lever, when its threshold changes, then the threshold line moves on the distribution chart.
5. Given a preset, when selected, then lever values match the documented measure and the result is within ±30 % of the official costing.
6. Given any pocket page, when compared to pensions, then it contains key figures, a "who" section, levers and sources in the same order.

## Design Notes

- Net effect always subtracts lost levies (CSG, income tax) on reduced pensions.
- Levers decided outside Parliament (e.g. Agirc-Arrco, run by social partners) carry a visible label.
- Both lenses get equal space. Neither is presented as "the right one".
