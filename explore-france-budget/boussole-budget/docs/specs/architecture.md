# Architecture

## Tech Stack

| Layer | Choice | Why | Tradeoff |
|---|---|---|---|
| Site framework | Astro, static output | Content-heavy pages, fast loads, islands for interactive parts | Less suited to app-wide shared state than a full SPA |
| Interactive UI | Preact islands + signals | Small bundle; reactive levers and meter | Smaller ecosystem than React |
| Language | TypeScript | Typed data and model; safer formulas | Build step required |
| Charts | Hand-built SVG components, D3 scales only | Full control of accessibility and theming; small | More code than a charting library |
| Model | Pure TypeScript functions, no UI dependency | Same code for scenario, « Et moi ? » and tests | Must stay disciplined about purity |
| Data | Versioned JSON/YAML files in the repo | Traceable, reviewable, no database | Manual updates; no admin UI |
| Backend | None | No personal data leaves the browser; zero ops | No saved profiles or server analytics on inputs |
| Auth | None | Anonymous public site | No per-user features |
| Hosting | Static host with CDN (e.g. Cloudflare Pages) | Free tier, fast, simple deploys from the repo | Vendor dependency for deploys |
| Analytics | Cookieless, aggregate only (e.g. Plausible) or none | Respects privacy; no consent banner | Limited behavioural insight |
| Testing | Vitest for the model; Playwright for key journeys | Calibration and privacy are testable | Test maintenance |

## Conceptual Data Model

| Entity | Key fields | Relationships |
|---|---|---|
| Source | id, label, url, publisher, publisher type, date, tag | Referenced by Figure, Lever, Hypothesis |
| Figure | id, value, unit, year, tag, source id, note | Belongs to a Pocket or the overview |
| Hypothesis | id, value, justification, source ids | Used by Distribution, Lever |
| Pocket | id, title, total, figures, lens charts, lever ids | Has many Levers and Figures |
| Distribution | id, population, brackets (bounds, counts, mass), year, scaling | Used by pension Levers and « Et moi ? » |
| Lever | id, pocket id, parameters (type, range, default), formula id, horizon, first-year share, macro coefficient, affected group, legislator (Parliament, social partners, local) | Belongs to a Pocket; read by Scenario |
| ReferenceCosting | lever id, parameter values, official value, source id | Used by calibration tests |
| Preset | id, label, lever values, source id | Applies to Scenario |
| Scenario | target, macro flag, lever values | Serialised in the URL; never stored server-side |
| Persona | id, name, predefined flag, status, birth year, salaries, pensions, household, capital income, wealth, tax credits, residence | Predefined in data files; custom ones in local storage only; never in URL |
| Impact | persona id, lever id, €/year, type (direct, diffuse, non-monetary), method note | Computed on the fly; never stored |
| RuleSet | legal date, parameters (PASS, rates, ages, thresholds) | Used by « Et moi ? » estimator; versioned by legal date |

## Key Technical Decisions

1. **Model and data are separate from UI.**
   - Rationale: research updates become data edits; formulas are testable alone.
   - Tradeoff: more upfront structure than the current single-file prototype.
2. **No backend, local-only personal data.**
   - Rationale: privacy by construction; trust is core to « Et moi ? ».
   - Tradeoff: no saved profiles across devices; no server-side usage insight.
3. **Scenario state lives in the URL.**
   - Rationale: shareable, bookmarkable, reproducible without storage.
   - Tradeoff: URL length limits the number of levers; needs compact encoding and versioning.
4. **Calibration tests gate every data or formula change.**
   - Rationale: each lever must stay within ±30 % of its reference official costing.
   - Tradeoff: reference costings must be curated and kept current.
5. **Rules are versioned by legal date.**
   - Rationale: law changes yearly (PLF/PLFSS); results must state which law they apply.
   - Tradeoff: maintaining several rule sets during transition periods.

## Migration from the prototype

- `app/index.html` stays the fast iteration sandbox until the Astro site reaches parity.
- Its `DATA`, `SRC` and `LEVERS` objects map to the Source, Figure, Hypothesis and Lever entities above.
