# Explore France's budget

Studies and interactive tools to understand France's public budget and weigh the options to fix it, with every figure sourced. Content is in French; project docs are mostly in English.

Two sub-projects, each in its own folder:

| Folder | What it is | Status |
|---|---|---|
| [`boussole-budget/`](boussole-budget/) | **Boussole budgétaire**: the broad tool. Explore the whole public budget, open each spending "pocket", build your own deficit-reduction scenario and see who it affects (« Et moi ? »). | Working prototype in `app/index.html`; PRDs and architecture for a full site; 16 research files |
| [`focus-retraites/`](focus-retraites/) | **Focus retraites**: one question looked at closely. How much do pensions paid to retirees who already earn well *without* them cost each year, band by band of non-pension income? | Study complete: report, reproducible model, independent review, literature search, interactive page |

## boussole-budget/

```
app/index.html     the prototype (a single-file Claude artifact page)
docs/prd/          product requirements: overview, budget pockets, scenario builder, « Et moi ? », sources
docs/specs/        target architecture (static Astro site, pure TypeScript model, no backend)
research/          01–16: background, then data, rules and costed levers per budget area
                   (pensions, health, social protection, education, debt, public service, revenue…)
```

Start with [`docs/prd/README.md`](boussole-budget/docs/prd/README.md). The prototype is published at <https://rchampourlier.com/lab/boussole-budget/>.

## focus-retraites/

```
REPORT.md          the study: approach, findings, method, calculations, review, literature, legal, limits, sources
app/index.html     the interactive page (Claude artifact fragment); app/preview.html to open locally
model/model.py     reproduces every figure (python3 + numpy); model/output.txt is its output
research/          independent review, literature search and its working notes
archive/           first variant (cap on total standard of living), superseded
```

Headline: retirees whose non-pension income exceeds 5 300 €/month per consumption unit (the net salary of 80 k€ gross, top ≈ 7 % of the population) are ≈ 300 000 and receive ≈ 12 bn € of pensions a year; withdrawing them would save only ≈ 6 bn €, since these pensions are taxed at 39–50 % at the margin. Start with [`focus-retraites/REPORT.md`](focus-retraites/REPORT.md).

## Shared conventions

- **Sources first.** Every figure carries its source; estimates and hypotheses are labelled as such.
- **Neutral.** The tools inform choices; they do not recommend one.
- **Pages are Claude artifact fragments** (no doctype or charset; the host adds them). To publish one in the rchampourlier.com Lab, add an `export_<slug>` function with a `wrap` line to [`scripts/export-to-site.sh`](../scripts/export-to-site.sh) at the root of this repo.
- **Units.** Standard of living (niveau de vie) is disposable income per consumption unit (1 for the first adult, 0.5 per other person aged 14+, 0.3 per child under 14), as in Insee and DREES data.
