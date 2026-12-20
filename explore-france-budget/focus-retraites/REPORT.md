# Pensions paid to retirees who already earn well without them (France)

Study report, 6–7 December 2026. Romain Champourlier, with Claude.

## Summary

**Question.** France spends about 14 % of GDP on pensions. How much of that goes to retirees who already have high incomes *without* their pension (wealth income, a working spouse)? Could withdrawing those pensions close a meaningful part of the gap?

**Main findings.**

1. **Pensions paid to retirees whose non-pension income exceeds a threshold** (income per consumption unit, before income tax, 2025 euros):

   | Non-pension income above | Retirees | Gross pensions paid / year | Real saving if withdrawn | Position in the population |
   |---|---|---|---|---|
   | 3 000 €/month | ≈ 730 000 | ≈ 26 bn € | ≈ 15 bn € | top 32 % |
   | 5 300 €/month (net salary of 80 k€ gross) | ≈ 300 000 | ≈ 12 bn € | ≈ 6 bn € | top 7 % |
   | 10 000 €/month | ≈ 110 000 | ≈ 4.6 bn € | ≈ 2.3 bn € | top 1.4 % |

   The "real saving" is about half the gross amount, because these pensions are currently taxed at 39–50 % at the margin (income tax + CSG), which the State would lose.

2. **Most of the money is in the lower bands.** The 3–4 k€ band alone (≈ 8.6 bn €) weighs as much as all bands above 6 k€ combined. Very high earners are few, and pensions are capped by the system's own ceilings, so they cost little in total.

3. **A broader variant** (cap each retiree's *total* standard of living at the level of a single person earning 80 k€ gross, ≈ 4 330 €/month after tax) would touch ≈ 1–1.2 M retirees and save ≈ 15 bn € net per year (range 11–19 bn €). It hits more people because it also catches retirees who cross the line thanks to their pension.

4. **Orders of magnitude.** 12 bn € is ≈ 3 % of the 370–400 bn € paid each year, slightly more than the 2025 pension deficit (5.1 bn €, COR). This is consistent with the only exact equivalent found in the literature (United States: 2.3 % of Social Security benefits go to people with > 100 000 $ of non-Social-Security income; Baker & Rho, CEPR 2011).

5. **Why this angle is almost never published in France.** Official statistics rank retirees by total income (pension included), never by non-pension income; the debate prices marginal measures (indexation, 10 % allowance, CSG: 1–6 bn €); pensions are treated as contributory rights, not means-tested benefits; matched data are recent and restricted; retirees weigh ≈ 40 % of voters. Abroad, means-testing almost always applies to flat, tax-funded pensions (Canada, Denmark, Australia, Chile), not to contributory ones.

6. **Law is less of a wall than politics.** The European Court of Human Rights has accepted pension caps and reductions above a threshold (*Valkov v. Bulgaria*, 2011; *Žegarac v. Serbia*, 2023) when proportionate; the Conseil constitutionnel accepted an income-modulated CSG increase on pensions (2017-756 DC). A full withdrawal of liquidated contributory pensions remains highly exposed, and the State does not directly control Agirc-Arrco.

**Outcome.** An interactive page (French, `app/index.html`) lets readers move the threshold, see the cost band by band with each band's position in the population, the typical retiree above the threshold, the context (COR figures), comparisons with other measures, and fold-out cards on method, limits, who would be affected and the legal question. Published version: <https://claude.ai/artifact/Q4NohB7W3tApQ616UAor7M>.

## Contents of this folder

```
REPORT.md                         this report
app/index.html                    the final page (artifact fragment, source of truth)
app/preview.html                  same page wrapped as a full HTML document, to open locally
archive/plafond-confort*.html     first variant (cap on total standard of living), superseded
model/model.py                    the model: reproduces every figure (python3 + numpy)
model/output.txt                  its output
research/independent-review.md    independent review of the first variant's calculation
research/literature-search.md     independent literature search (France and abroad)
research/literature-search-notes.md   raw working notes of that search
```

## 1. Approach

The study went through five steps.

1. **Framing.** Starting point: the pension system looks unsustainable given demographics and public finances. Rather than discussing retirement age, the question was whether a population exists that receives significant pensions it does not need.
2. **First cut: individual pension above 2 000 € gross.** Withdrawing all pensions above 2 000 € would free ≈ 130–140 bn € (≈ 100 bn € net), but 2 000 € is the median standard of living of retirees, not "the rich": for the top 20 % of retired households, pensions are still two thirds of income (DREES). Rejected.
3. **Top bucket only (above ≈ 10 000 €/month, top 1 %).** People there clearly do not need their pension (12 % of the top 1 %'s standard of living, Insee), but their pensions total only ≈ 7–8 bn € (≈ 4 bn € net). Too small.
4. **Cap on total standard of living** at the level of a single person earning 80 k€ gross (the author's own salary, judged "very comfortable" in the Paris region). First estimate ≈ 15 bn € net, ≈ 1 M retirees. This calculation was **reviewed by an independent model instance**, which confirmed the order of magnitude but widened the range to 11–19 bn € (section 4). A report and a first page were published (`archive/`).
5. **Pivot to non-pension income.** The author preferred a clearer question: *for people who already earn more than N € without their pension, how much do their pensions cost?* This became the final page, first as cumulative thresholds, then as **income bands** with each band's **percentile in the population**, and a clear distinction between gross amount paid and real saving.

An **independent literature search** (separate agent, ≈ 160 tool calls, French and English sources) then checked whether similar analyses exist (section 5).

## 2. Data sources

| Source | What is used |
|---|---|
| DREES, *Les retraités et les retraites*, 2025 edition, fiche 09 (ERFS 2022) | 2.883 M retirees above D8 of the population (2 940 €/month); mean 4 470 €, median 3 610 €; top 10 % of retirees > 3 530 €; income composition of retired households above D8: pensions 65.6 %, activity 28.4 %, wealth 29.6 %, direct taxes −24.6 % of disposable income |
| DREES, *Vue d'ensemble* 2025 | Pension spending 370 bn € in 2023 (13.1 % of GDP); mean pension 1 666 € gross |
| Insee, *Revenus et patrimoine des ménages* 2024, « Très hauts revenus » (Filosofi 2021) | Income before redistribution per CU: median 24 800 €, D9 50 140 €, top 1 % 121 370 €, top 0.1 % 332 420 €/year; pensions = 11.9 % of the top 1 %'s standard of living |
| COR, annual report 2026 (June 2026) | Pension spending 14.1 % of GDP in 2025; deficit 5.1 bn € (0.2 % of GDP) in 2025, 0.9 % of GDP in 2045, 2.4 % in 2070; 20–64 year-olds per person aged 65+: 3.6 (2009), 2.5 (2025), 1.6 (2070); retirees' standard of living 2 473 € vs 2 468 € for the whole population (2023) |
| IPP (via Meilleurtaux, Oct. 2026), Cour des comptes (via OFCE, Jan. 2025) | Comparison measures: one-year de-indexation 5.5 bn €, end of the 10 % allowance 4.5 bn € (5.4 bn € per IPP for 2027), partial CSG alignment 4.2 bn € |

All figures from 2022 data are brought to 2025: +8 % (prices) in the first variant; +10 % (pension growth) and +3 % (headcount) in the final model, as recommended by the review.

## 3. Methodology and calculations

All calculations are in `model/model.py`; its output is `model/output.txt`.

### 3.1 Concepts

- **Standard of living (niveau de vie)**: household disposable income divided by consumption units (CU): 1 for the first adult, 0.5 per other person aged 14+, 0.3 per child under 14. A couple counts as 1.5: a couple with 7 950 €/month has the same standard of living as a single person with 5 300 €.
- **Non-pension income**: household income other than pensions (wealth income, earnings of a household member still working), before income tax, per CU.
- **Gross pension**: what the pension schemes pay. **Real saving**: gross pension minus the income tax and CSG it generates today, i.e. what public finances would actually save if it were withdrawn.

### 3.2 The threshold "80 000 € gross"

| Step | Amount |
|---|---|
| Gross salary | 80 000 €/year |
| Employee contributions (≈ 20.5 %, executive, 2025 ceilings) | ≈ 16 400 € |
| Net salary before income tax | ≈ 63 500 €/year ≈ **5 300 €/month** (used as threshold N in the final page) |
| Income tax, single person, 2025 scale, 10 % allowance | ≈ 10 900 € |
| Disposable income | ≈ 52 600 €/year ≈ **4 390 €/month** (4 330 € used in the cap variant, 1.5 % prudent) |

### 3.3 Reconstructing the top of the retiree distribution

Individual data crossing pensions and other income are not public, so the distribution above D8 is reconstructed from DREES aggregates.

- **First variant**: a single Pareto law above 2 940 €. Fitted on the median (α = 3.38), it reproduces the 10 % of retirees above 3 530 € but underestimates the mean (4 175 € vs 4 470 €); fitted on the mean (α = 2.92), it distorts the median.
- **Final model**: a **two-piece Pareto** (α = 3.38 up to 3 530 €, α = 2.7 above), which matches the median, the retirees' D9 and the mean (4 494 €).

### 3.4 First variant: cap on total standard of living

For each retiree above the threshold T (4 330 €/month, i.e. ≈ 4 009 € in 2022 euros):

```
pension_after_tax = min(0.55 × standard_of_living, 3 500 €/CU)
cut               = min(pension_after_tax, standard_of_living − T)
saving            = Σ cut × 0.85 CU per retiree × 12 × 1.08
```

| Variant | Retirees | Average cut | Net saving |
|---|---|---|---|
| α 3.38, share 55 %, cap 3 500 (central) | 1.01 M | 1 199 €/month (46 % of pension) | 14.5 bn € |
| α 3.38, 65 %, 4 500 | 1.01 M | 1 289 € | 15.6 bn € |
| α 2.92, 55 %, 3 500 | 1.17 M | 1 342 € | 18.8 bn € |
| α 2.92, 65 %, 4 500 | 1.17 M | 1 465 € | 20.5 bn € |

Check: 1.01 M × 1 200 € × 12 ≈ 14.5 bn €. After the independent review's corrections (section 4), retained estimate: **≈ 15 bn € net, range 11–19 bn €**, ≈ 23–28 bn € gross (6–7 % of pensions).

### 3.5 Final model: pensions of retirees with high non-pension income

1. Standard of living x from the two-piece Pareto (40 000 quantiles).
2. Pre-tax income per CU: `y = x / (1 − t)`, with an average direct tax rate t rising from 15 % at D8 to 25 % at 9 000 €/month.
3. Pension share of pre-tax income: mean `0.67 − 0.32 k` (k from 0 at D8 to 1 at 8 940 €), **dispersed** across households (9 equal-weight draws, standard deviation 0.18, bounded 5–97 %). Calibrated so that the income-weighted share is 52.8 %, versus 52.6 % in DREES data (65.6 / 124.6).
4. Gross pension per CU capped at 5 000 €; non-pension income = y − pension.
5. Select retirees with non-pension income > N; sum their gross pensions × 0.85 CU per retiree × 12; bring to 2025 (+10 % pensions, +3 % headcount).
6. Real saving: gross × (1 − marginal rate), marginal rate 39.1 % (CSG/CRDS/CASA 9.1 % + income tax 30 %) below 7 000 €/month, 50.1 % (income tax 41 %) above.

Results by threshold:

| Non-pension income above | Retirees | Gross | Net | Average gross pension | Average non-pension income (per CU) | Top % |
|---|---|---|---|---|---|---|
| 3 000 € | 0.73 M | 26.0 bn € | 15.0 bn € | 2 960 € | 6 761 € | 32 % |
| 4 000 € | 0.46 M | 17.5 bn € | 9.7 bn € | 3 165 € | 8 736 € | 16 % |
| 5 000 € | 0.33 M | 12.8 bn € | 6.9 bn € | 3 287 € | 10 510 € | 8.6 % |
| 5 300 € | 0.30 M | 11.8 bn € | 6.3 bn € | 3 314 € | 11 007 € | 7.4 % |
| 6 000 € | 0.25 M | 10.0 bn € | 5.2 bn € | 3 368 € | 12 117 € | 5.4 % |
| 8 000 € | 0.16 M | 6.7 bn € | 3.3 bn € | 3 482 € | 14 967 € | 2.5 % |
| 10 000 € | 0.11 M | 4.6 bn € | 2.3 bn € | 3 557 € | 17 831 € | 1.4 % |
| 15 000 € | 0.05 M | 2.1 bn € | 1.1 bn € | 3 912 € | 25 920 € | 0.5 % |

Results by band (as shown on the page):

| Band (non-pension income per CU) | Retirees | Gross pensions / year | Position in the population |
|---|---|---|---|
| 3–4 k€ | ≈ 273 000 | 8.6 bn € | top 16–32 % |
| 4–5 k€ | ≈ 135 000 | 4.6 bn € | top 9–16 % |
| 5–6 k€ | ≈ 79 000 | 2.9 bn € | top 5–9 % |
| 6–7 k€ | ≈ 51 000 | 1.9 bn € | top 3.6–5 % |
| 7–8 k€ | ≈ 36 000 | 1.4 bn € | top 2.5–3.6 % |
| 8–9 k€ | ≈ 28 000 | 1.1 bn € | top 1.9–2.5 % |
| 9–10 k€ | ≈ 23 000 | 0.9 bn € | top 1.4–1.9 % |
| 10–15 k€ | ≈ 63 000 | 2.5 bn € | top 0.5–1.4 % |
| > 15 k€ | ≈ 45 000 | 2.1 bn € | top 0.5 % |

**Sensitivity.** Varying the dispersion (0.12–0.24) and the mean profile of the pension share moves the results by about ±10 % (26 → 25.5–28.5 bn € at 3 000 €; 12.8 → 12.3–13.8 bn € at 5 000 €; 4.6 → 4.4–4.9 bn € at 10 000 €). Overall uncertainty, including model structure, is about ±30 %.

### 3.6 Position in the population (percentiles)

The threshold N (2025 euros) is converted to 2021 euros (÷ 1.13, nominal income growth) and placed in the Insee distribution of income before redistribution per CU:

- below D9: lognormal through the median (24 800 €) and D9 (50 140 €), σ = 0.549;
- D9 to top 1 %: Pareto, α = 2.605;
- above the top 1 %: Pareto, α = 2.285 (fitted between top 1 % and top 0.1 %).

So 10 000 €/month in 2025 is the top ≈ 1.4 % (the top 1 % threshold was 10 110 €/month in 2021, ≈ 11 300 € in 2025). These positions are approximate: Insee publishes only a few reference points.

## 4. Independent review (first variant)

A separate model instance, which had not seen the conversation, re-checked the sources, re-ran the script and tested the method. Full text: `research/independent-review.md`.

- **Verified**: all DREES and Insee figures; the script reproduces the results.
- **Corrected**:
  - the 80 k€ threshold is ≈ 4 390 €/month (contributions ≈ 20.5 %, not 23 %);
  - the 12 % pension share of the top 1 % covers the whole top 1 % of the population, mostly working people, not retirees; the "≈ 100 000 retired households in the top 1 %" figure had no source and was removed;
  - the saving accrues to the pension schemes (mainly Agirc-Arrco for executives), net of lost income tax and CSG, not to "the State";
  - in gross terms the cap removes 23–28 bn €, i.e. 6–7 % of pensions, not 4 %;
  - comparison measures were attributed precisely (IPP 2027 horizon; Cour des comptes via OFCE).
- **Method, step by step** (central variant 14.6 bn €): better-fitted tail ≈ 18.5 bn € → pension share falling and dispersed at the top ≈ 16 bn € → marginal rather than average tax rate for fully withdrawn pensions ≈ 14 bn € → indexation at pension growth rather than prices ≈ 15–15.5 bn €. **Retained: ≈ 15 bn € net, 11–19 bn €**, before behavioural responses. These corrections were built into the final model (two-piece Pareto, dispersed share, marginal rates, pension-growth indexation).

The final model (section 3.5) has **not** been independently reviewed.

## 5. Literature search: has anyone done this?

Full text: `research/literature-search.md`.

**Verdict.** Many related studies exist, but no French publication takes exactly this angle (rank retirees by non-pension income and price the pensions paid above a threshold). The only exact equivalent is American.

Closest analyses:

- **Baker & Rho, CEPR, 2011** (United States): exactly this method. 2.3 % of Social Security benefits go to people with > 100 000 $ of non-SS income (1.2 % above 130 000 $). A 20 % withdrawal above 100 000 $ saves 1.33 % of benefits gross, 0.67 % after behaviour, ≈ 0.07 % once lost income tax is counted.
- **IPP, *Perspectives budgétaires*, ch. 3, June 2026** (Aubert, Tô, Tochev): targeted under-indexation, four targeting rules each calibrated at 1 bn €. Targeting by CSG rate (household taxable income, so wealth and spouse included) is the most redistributive, but nets only 750–780 M€ per bn €; IPP notes it undermines the contributory principle. Agirc-Arrco excluded.
- **IPP note, 28 Sept. 2026** (via press): nine scenarios; freezing pensions above 3 000 € gross yields 1.2 bn €, but the threshold is on individual pension, not household income.
- **Insee Analyses n° 118, April 2026**: 398 bn € of pensions in 2023; nearly two thirds go to the richer half; ranking includes the pension.
- **COR sessions of 5 February and 15 October 2026**: retirees' standard of living 100.2 % of the population's (106.5 % with imputed rents); among the richest 10 % of retirees the pension is only 69 % of income; the richest quarter of retired households hold on average 967 200 € of wealth.
- **Observatoire des inégalités, 2023**: the 10 % best-pensioned retired households receive 59 bn € (17 % of pensions), ranked by pension amount.

French proposals targeting well-off retirees: Institut Montaigne 2026 (CSG alignment + end of allowance 16.5 bn €), Fondation Jean-Jaurès 2025, Institut Avant-garde 2026, Terra Nova / La Grande Conversation 2024, Cour des comptes 2025. In the 2027 social security budget, article 35 (freeze above ≈ 1 280 €/month, ≈ 4 bn €) was removed by the Senate; the joint committee failed on 26 November 2026.

Abroad: Canada's OAS clawback (15 % above 93 454 $, ≈ 8 % of recipients), Australia's means-tested Age Pension, Denmark's income-tested pension supplement, Chile's PGU (excludes the richest 10 %), the UK Winter Fuel Payment clawback above 35 000 £ (2025), and US taxation of Social Security benefits (55.1 bn $ in 2024). Strong means tests apply almost always to flat, tax-funded pillars.

Why the angle is rare in France (documented): contributory principle (IPP, Institut Montaigne, Comité de suivi des retraites), Agirc-Arrco joint governance, data access (first EIR–EDP matching in 2026; ERFS under-captures wealth income), electoral weight of retirees (≈ 40 % of votes cast), and a debate framed around age, indexation, allowance and CSG.

## 6. Legal question

- **Contributory right.** Pensions are the counterpart of contributions. Withdrawing them on the basis of other income turns a contributory right into a means-tested benefit; this is the main objection (IPP, Institut Montaigne).
- **Equality before the law.** Two retirees with the same contributions would be treated differently depending on wealth or a spouse's earnings, and differently from workers with the same income.
- **Confiscatory taxation.** Withdrawing the whole pension above a threshold amounts to a 100 % marginal levy. The Conseil constitutionnel censured a ≈ 75 % marginal rate on "retraites chapeau" in 2012 (decision 2012-662 DC, reference not re-verified).
- **European Convention on Human Rights (Protocol 1, art. 1).** Pensions are protected as possessions, but the Court has accepted caps and reductions above a threshold when proportionate and justified by the general interest (*Valkov v. Bulgaria* 2011, *Koufaki v. Greece* 2013, *da Silva Carvalho Rico v. Portugal* 2015, *Žegarac v. Serbia* 2023). A total withdrawal of liquidated pensions remains highly exposed.
- **Conseil constitutionnel, 2017-756 DC**: validated the income-modulated CSG increase on pensions.
- **Agirc-Arrco**: managed by unions and employers; the State cannot change its pensions by law alone (the 2023 attempt to tap its surpluses was dropped).
- **More robust variants**: progressive contribution on high retiree incomes, under-indexation above a threshold, partial rather than total reduction.

**Open correction.** The page's "La question légale" card is more categorical than this research supports (it says the Court accepts proportionate reductions "pas une suppression totale de pensions déjà acquises", and does not mention *Valkov* or 2017-756 DC). It should be nuanced: the main obstacle is political and contributory more than strictly legal.

## 7. Limitations

- **Estimate, not a count**: no public data cross individual pensions with household non-pension income; the distribution is reconstructed from published aggregates (±30 %).
- **Household income**: a retiree whose spouse still works counts as having high non-pension income; a pension could be withdrawn because of the spouse's earnings.
- **Under-captured wealth income** in tax data (life insurance, unrealised gains; the Patrimoine survey captures 32 % of national-accounts financial assets): the number of retirees above each threshold is probably underestimated.
- **Coverage**: metropolitan France, ordinary housing; excludes ≈ 0.9 M retirees abroad and ≈ 0.8 M overseas or in institutions.
- **Behaviour**: with a 100 % marginal levy, households would restructure (life insurance, holding companies, deferred dividends, stopping work while retired, emigration); a 20–30 % loss of yield is plausible. Baker & Rho show savings can almost vanish.
- **Below 3 000 €/month** the model no longer covers enough retirees (it only models those above D8).
- **Gross is not saving**: the real saving is about half the gross amount, and the part paid by Agirc-Arrco would not reach the State budget.

## 8. Outcome artifacts

| Artifact | Status | Link / file |
|---|---|---|
| « Retraites et hauts revenus »: interactive page (bands, percentiles, typical retiree, context, comparisons, method, limits, who is affected, legal) | **Final** | <https://claude.ai/artifact/Q4NohB7W3tApQ616UAor7M> · `app/index.html` |
| « Le plafond confort »: cap on total standard of living | Superseded | <https://claude.ai/artifact/LuL7L6p9UBQY2WL1kmVxCL> · `archive/` |
| Report on the cap variant (Claude Docs, reviewed) | Superseded by this report | <https://claude.ai/artifact/1xWs1Xhnt7FrnocsBwBU9U> |

The page is a Claude artifact fragment (no doctype/charset), like the Boussole budgétaire. To publish it in the rchampourlier.com Lab: add a `wrap` line for `$DEV/explore-france-budget/focus-retraites/app/index.html` to `scripts/sync-lab.sh`, a homepage Lab entry and a README table row, then sync, commit and deploy.

## 9. Next steps

1. Correct the legal card on the page (section 6).
2. Independent review of the final model (section 3.5).
3. Deepen the legal analysis: what would have to change for such a measure to be possible.
4. Publish the page in the rchampourlier.com Lab.

## 10. Sources

Opened and used directly in the calculation:

- DREES, *Le niveau de vie des retraités*, fiche 09, 2025: <https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Fiche%2009%20-%20Le%20niveau%20de%20vie%20des%20retrait%C3%A9s.pdf>
- DREES, *Vue d'ensemble*, 2025: <https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Vue%20d%27ensemble.pdf>
- DREES, *Le niveau des pensions*, fiche 05, 2025 (used by the review): <https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Fiche%2005%20-%20Le%20niveau%20des%20pensions.pdf>
- Insee, « Très hauts revenus », 2024: <https://www.insee.fr/fr/statistiques/7941389?sommaire=7941491>
- COR, synthesis of the 2026 annual report: <https://www.cor-retraites.fr/sites/default/files/2026-06/Synth%C3%A8se_RA_2026.pdf>
- IPP via Meilleurtaux, October 2026: <https://placement.meilleurtaux.com/retraite/actualites/2026-octobre/retraites-3-pistes-deconomies-et-leurs-effets-en-2027.html>
- OFCE, 9 January 2025 (10 % allowance, Cour des comptes figure): <https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250109_PM/>

Literature search (opened by the search agent; full list in `research/literature-search.md`):

- Baker & Rho, CEPR, 2011: <https://www.policyarchive.org/download/96124>
- IPP, *Sous-indexer les retraites*, June 2026: <https://www.ipp.eu/wp-content/uploads/2026/06/Chapitre_Desindexation_retraite___Rapport_Perspectives_Budgetaires_2027-3.pdf>
- Insee Analyses n° 118, April 2026: <https://www.insee.fr/fr/statistiques/8974371>
- Observatoire des inégalités, « Retraites : qui reçoit combien ? »: <https://www.inegalites.fr/Retraites-qui-recoit-combien>
- Insee Première n° 1928 (2022 turnout by age): <https://www.insee.fr/fr/statistiques/6658145>
- CBO budget options: <https://www.cbo.gov/budget-options/58629>, <https://www.cbo.gov/budget-options/56838>
- Also cited (see research file): COR session documents of 5 Feb. 2026 and 2026 annual report part 3 ch. 2; DREES *Études et Résultats* 1369 (March 2026); Institut Montaigne *Repères* « Retraite » 2026; Fondation Jean-Jaurès (Jan. 2025); Institut Avant-garde (June 2026); La Grande Conversation (Oct. 2024); IFRAP revue 263; Cour des comptes (Feb. 2025, via vie-publique.fr); Comité de suivi des retraites (2025); Conseil constitutionnel 2017-756 DC; ECHR factsheet on austerity measures and *Valkov v. Bulgaria*; canada.ca (OAS recovery tax); AIHW; lifeindenmark.borger.dk; Superintendencia de Pensiones (Chile); gov.uk (Winter Fuel Payment); CRFB (2026); Brookings (Jan. 2026); SSA Trustees report 2025; OECD *Pensions at a Glance 2025*.

Not opened or not verified: IPP note of 28 Sept. 2026 and COR documents of 15 Oct. 2026 (known through press only); Conseil constitutionnel 2003-483 DC and 2012-662 DC; paywalled national press (Les Échos, Le Monde) only partly covered.
