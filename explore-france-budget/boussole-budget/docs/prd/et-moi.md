# Qui est concerné ? — situations, personas et impacts individuels

## What & Why

- A dedicated tab that turns the scenario into impacts on people.
- The visitor describes their own situation, picks a predefined persona, or creates personas of their own.
- One view compares the impact of all selected measures across every persona.
- Each persona opens a detailed breakdown, measure by measure.
- Answers two questions in budget debates: "Am I affected?" and "Who pays the most?"
- Runs entirely in the browser. Nothing is sent or stored on a server.
- Gives illustrative estimates, not official simulations.

## Concepts

| Concept | Definition |
|---|---|
| Situation | The set of facts describing a household: status, age, income, pension, household, wealth, tax credits |
| Persona | A named situation. Either predefined (curated by the project) or custom (created by the visitor) |
| « Ma situation » | The visitor's own persona. One per visitor, editable, optional |
| Impact | Change in a persona's yearly income caused by one measure, in €/year, €/month and % of income |
| Direct impact | Computed from the persona's own facts (e.g. pension freeze on their pension) |
| Diffuse impact | Not attributable to one household (e.g. slower health spending). Shown as an average per inhabitant, clearly labelled |
| Non-monetary impact | A change without a direct € value (e.g. retirement 6 months later) |

## Situation inputs

| Input | Used for |
|---|---|
| Status: retiree, private employee, civil servant, self-employed, without work, capital income | Which rules and measures apply |
| Birth year | Legal age, years to retirement |
| Household: single or couple, dependants, single parent | Tax shares, CSG rate |
| Gross annual salary, self and partner | Contribution measures, income tax |
| Gross monthly pension, self and partner | Pension measures, CSG, 10 % tax allowance |
| Yearly capital income | Income reference, top-wealth measures |
| Net wealth | Top-wealth measures |
| Yearly tax credits and reductions used | Tax-break measures |
| Place of residence (Paris, large city, rest of France) | Descriptive in MVP; regional effects later |

All inputs except status are optional. Missing inputs use documented defaults.

## Predefined personas (initial set)

Each persona represents a large category. Values are calibrated on Insee distributions (`research/13-distributions-personas.md`): living standard per consumption unit 2024 uprated ×1.03 to 2026, net household wealth 2024. The app shows each persona's computed position.

| Persona | Key facts | Represents | Computed position |
|---|---|---|---|
| Cadre aisé à Paris | Couple, 2 children, €150k + €70k gross, €1.5M wealth, home-help tax credit | Top 5 % of living standards | Top 5 % (≈ €70,500/UC) |
| Retraité du top 10 % | Couple of retirees, €3,600 + €1,800 gross monthly pensions, €900k wealth | Main pension above the 9th decile (≈ €3,130) | 9th decile of living standard |
| Retraité médian | Couple, €2,150 + €1,500 pensions, €4k capital income | Median retired household (≈ €27,600/UC) | ≈ €28,100/UC |
| Retraitée modeste | Widow living alone, €1,050 pension | Low pensions, below the poverty line | 2nd decile, below €16,500 |
| Foyer précaire | Single parent, 2 children, part-time €14k gross | Single-parent families, 2nd decile | 2nd decile |
| Salarié au SMIC | Single, €22,184 gross (full-time SMIC) | Minimum-wage workers | 3rd decile |
| Enseignante fonctionnaire | Couple, 2 children, €45k + €35k | Middle-class public employees | 6th decile |
| Artisan indépendant | Couple, 1 child, €47k + €28k | Self-employed craftsmen | 8th decile |
| Très grande fortune | €500M wealth, €2M capital income | ≈ 1,800 households above €100M | Top 1 % |
| Demandeur d'emploi | Single, previously €30k gross, tenant | Compensated jobseekers | 2nd decile |
| Adulte en situation de handicap | Single, no work, AAH, social housing | AAH recipients living alone | 2nd decile |

## User Stories

1. As a visitor, I want to describe my own situation in a dedicated tab, so that every measure shows its impact on me.
2. As a visitor, I want to pick a predefined persona, so that I see impacts without entering my data.
3. As a visitor, I want to create and name my own personas, so that I model my family or other cases.
4. As a visitor, I want one view comparing all personas, so that I see who bears the scenario.
5. As a visitor, I want to open one persona's details, so that I see each measure's impact and how it is computed.
6. As a visitor, I want direct, diffuse and non-monetary impacts kept apart, so that I am not misled by averages.
7. As a visitor, I want to see where a persona sits in national distributions, so that I judge representativeness.
8. As a privacy-conscious visitor, I want proof my data stays local, and a way to delete it, so that I trust the tool.
9. As a visitor, I want to know each estimate's limits, so that I do not mistake it for advice.

## Acceptance Criteria

1. Given the « Qui est concerné ? » tab, when opened, then predefined personas and the visitor's own personas are listed and selectable.
2. Given « Ma situation », when the visitor edits any input, then all impacts recompute within 100 ms.
3. Given a custom persona, when created, renamed, duplicated from a predefined one, or deleted, then the list updates and the change persists in this browser only.
4. Given active measures, when the comparison view renders, then each persona shows total yearly impact in € and % of income, sorted or sortable.
5. Given a persona, when its details open, then each active measure lists its impact (€/month, €/year), its type (direct, diffuse, non-monetary) and a one-line method.
6. Given diffuse measures, when shown, then their values are labelled "moyenne par habitant" and excluded from the direct total.
7. Given a household-based measure (CSG, 10 % tax allowance), when computed, then it uses the persona's household tax shares and the dated 2026 scales.
8. Given no active measure, when the tab opens, then personas still show and a prompt links to the budget blocks.
9. Given personal inputs, when network activity is inspected, then no request contains them, and shared scenario links never include them.
10. Given "delete my data", when clicked, then all custom personas and « Ma situation » are removed from the browser.
11. Given the same inputs and scenario, when computed twice, then results are identical.
12. Given any result, when displayed, then a limits notice and links to official simulators (info-retraite.fr, impots.gouv.fr) are visible.

## Design Notes

- Personas share one card layout. Predefined and custom personas differ only by a label.
- Persona names describe situations, never moral categories ("aisé", not "privilégié").
- Wording stays factual: "Cette mesure réduirait le revenu de ce foyer de 230 € par an."
- Impact totals never mix direct and diffuse values.
- Personal inputs persist only in local storage, with a visible "Effacer mes données" button.
- Estimator rules are dated. Law changes are versioned with the data.
