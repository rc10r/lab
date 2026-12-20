# Boussole budgétaire — Product PRD

## Table of Contents

- [Vue d'ensemble du budget](./budget-overview.md)
- [Poches budgétaires (retraites en premier)](./budget-pockets.md)
- [Constructeur de scénario](./scenario-builder.md)
- [Qui est concerné ? — situations, personas et impacts](./et-moi.md)
- [Sources et transparence](./sources-transparency.md)
- [Architecture](../specs/architecture.md)

## Elevator Pitch

A free, neutral website where any French citizen can understand the public budget, test ways to fix it, and see what each option would cost them personally.

## Problem & Mission

**Problem**
- The deficit is 5.4 % of GDP and debt nears 120 %. Interest costs are rising fast.
- Public debate lacks shared numbers. Claims rarely show their size, source, or who pays.
- Citizens cannot judge options like freezing pensions or taxing large fortunes.
- They cannot tell whether a measure would affect them.

**Mission**
- Make the budget legible in minutes.
- Show every option with its yield, who bears it, and its trade-offs.
- Let each person see their own exposure, privately.
- Stay strictly neutral: inform choices, never make them.

## Target Audience

Curious citizens with no economics background.

| Segment | Job to be done |
|---|---|
| Engaged citizen | "I hear about the deficit. Where does the money actually go?" |
| Retiree or near-retiree | "Would this pension measure hit me? By how much?" |
| Worker / taxpayer | "Is it fair that I pay? What else could be done?" |
| Student, teacher | "I need a clear, sourced explanation to learn or teach." |

Secondary: journalists and associations who reuse figures and share scenarios.

## Goals & Non-Goals

**Goals**
- A first-time visitor understands the deficit and the top 3 spending areas in under 2 minutes.
- A visitor builds a first scenario in under 3 minutes.
- 100 % of displayed figures carry a source and a status tag (officiel / estimation / hypothèse).
- Each lever's costing stays within ±30 % of the reference official costings when such costings exist.
- « Et moi ? » runs entirely in the browser. Zero personal data leaves the device.
- Scenarios are shareable by link.
- The site is fully usable on a phone.

**Non-Goals**
- No recommendations, rankings of "best" options, or political endorsements.
- No individual pension or tax advice. Estimates are illustrative, not official simulations (not "M@rel", not impots.gouv).
- No user accounts, saved profiles, or server-side storage of personal data.
- No full macroeconomic model. Macro effects stay coarse, sourced ranges.
- No local-government budgets for individual communes.
- No real-time parliamentary tracking in the MVP.

## User Roles

| Role | Description | Access |
|---|---|---|
| Visitor | Anyone on the site, anonymous | Read everything, build scenarios, use « Et moi ? », share links |
| Maintainer | Project team updating data and content | Edits data files and content through the repository |

## Primary User Journeys

**1. Understand the budget, then drill into a block**
1. Land on the main spending blocks, sized by amount, with deficit and debt above.
2. Pick a block (e.g. pensions) to open its page.
3. Read who receives what, then review the actions possible on that block.

**2. Build a scenario**
1. Choose a target (3 % deficit or stabilising debt).
2. Adjust levers across areas and watch the gap close.
3. See who bears the effort, then share the link.

**3. See who is affected, including me**
1. Open « Qui est concerné ? »; describe my situation or pick a persona.
2. Compare the scenario's impact across all personas.
3. Open one persona to see each measure's impact and method.

## Design Principles

**Emotional thesis:** Feels like a clear public ledger — sober, precise, and on nobody's side.

**UI Principles**
- Numbers first, adjectives never. Every claim shows its size in € and in % of GDP.
- Show who pays next to what it yields. Yield and burden always appear together.
- Every figure shows its source and status in one glance.
- Progressive depth: spending blocks first, one block's detail and actions on demand, method at the bottom.
- Same treatment for every option. Equal visual weight, same fields, no loaded labels.

**Voice & Tone**
- **Plain** — Onboarding: « Le déficit, c'est l'écart entre ce que l'État dépense et ce qu'il prélève. »
- **Precise** — Success: « Votre scénario réduit le déficit de 38,2 Md€ à terme, soit 1,3 point de PIB. »
- **Even-handed** — Error: « Ce montant dépasse nos données (max. 20 000 €/mois). Saisissez une valeur plus basse. »

**Accessibility**
- WCAG 2.2 AA contrast in light and dark themes.
- Full keyboard navigation for every lever and chart.
- Semantic structure; every chart has a data-table alternative.
- Meaning never carried by color alone.

## Phased Roadmap

**MVP**
- Budget overview opening on selectable spending blocks, each leading to its actions.
- Pensions deep dive with two lenses (individual pension, household living standard).
- Simple levers for the other main areas.
- Scenario builder with target, gap meter, burden split, shareable link.
- « Qui est concerné ? » tab: own situation, predefined and custom personas, comparison and detail views, for all MVP measures.
- Sources and hypotheses page.

**V1**
- Deep dives for health, public payroll, local government, business aid, tax breaks, top wealth.
- Persona impacts refined with full tax and contribution rules; regional effects.
- Distributional view: effort by income decile.
- Compare two scenarios side by side.
- Annual data refresh process (budget bill each October, Insee each spring).

**V2+**
- Multi-year trajectory (2027–2035) with debt dynamics.
- Preset scenarios from parties, think tanks, and the budget bill, presented neutrally.
- English version.
- Embeddable widgets for media.

## Risks & Open Questions

1. **Perceived bias.** Lever choice and wording can look partisan. Mitigation: symmetric lever catalogue, public method, external review.
2. **« Et moi ? » read as advice.** Users may treat estimates as official. Mitigation: ranges, clear limits, links to official simulators.
3. **Data gaps.** Pension distribution detail and CSG-rate splits are partly hypothetical. Ranked first for research.
4. **Moving law.** PLF/PLFSS 2027 is still being voted. Content must show its legal date.
5. **Static costings.** No behaviour or macro feedback by default. Users may over-trust totals.
6. **Maintenance load.** Figures age yearly. Needs a light update routine.
7. **Open question:** which non-profit or academic partner could review the method?
8. **Open question:** Should we support multiple deficit baselines (government vs independent forecasts)?
