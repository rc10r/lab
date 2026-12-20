# Independent review of the cap calculation (6 December 2026)

Reviewer: a separate model instance (Claude, Fable tier), given only the report on the cap variant and its script, not the conversation. It opened the DREES and Insee sources, re-ran the script and tested alternative assumptions without changing files. Original in French, lightly condensed; figures unchanged.

## (a) Verdict

The order of magnitude of ≈ 15 bn € net holds, but partly through offsetting errors: the central variant underestimates the tail of the distribution and the 2022 → 2025 uprating, and overestimates what can be recovered from well-off households that depend little on their pension. Re-estimate: central 13–16 bn €, honest range **11 to 19 bn €**. The published range (14.6–20.5) wrongly presented 14.6 as a floor: the risk is symmetric, if anything skewed downwards. The ≈ 1 M affected retirees (1.0–1.2 M) and the average cut of ≈ 1 100–1 300 €/month are plausible.

## (b) Source figures

Verified and correct:

- DREES fiche 09 (ERFS 2022): 2 883 thousand retirees ≥ D8, mean 4 470 €, median 3 610 €, 15 548 thousand retirees in scope, top 10 % of retirees > 3 530 €.
- D8 = 2 940 € is a decile of the whole population, not of retirees (to be stated).
- Shares 28.4 / 65.6 / 29.6 / −24.6 % are correct, for households with at least one retiree, as % of disposable income; pensions are therefore before direct taxes.
- DREES overview: 370 bn € and 13.1 % of GDP in 2023.
- Pareto fit: α 3.38 gives median 3 609 € and 10.0 % above 3 530 €; α 2.92 gives mean 4 471 €.
- Comparisons: 5.5 bn € (de-indexation, IPP, 2027 horizon) and 4.2 bn € (CSG, IPP) appear in Meilleurtaux, Oct. 2026; 4.5 bn € (10 % allowance) is attributed to the Cour des comptes by the OFCE (9 Jan. 2025).

Errors or imprecisions:

1. **Top 1 %**: the 11.9 % pension share (Insee, 2021) covers everyone in the top 1 % of the population, mostly working people, ranked by income before redistribution, not retirees in the top 1 %. The "≈ 100 000 retired households" figure has no source.
2. **Contributions at 80 000 € gross**: ≈ 20.5 % (≈ 16 400 €), not 23 %; net ≈ 63 600 €.
3. **Income tax**: ≈ 10 950 €; disposable income ≈ 52 600 €/year ≈ 4 390 €/month. The 4 330 € threshold is within 1.5 % (≈ −3 % on the result). "In the Paris region" has no effect and should go.
4. **"4 % of pension spending"** compares a 2025 net figure with 2023 gross spending; in gross terms (23–28 bn €) it is 6–7 %.
5. **Allowance**: the same Meilleurtaux source gives 5.4 bn € (IPP, 2027); sources and years were mixed.
6. **"Freeze of basic pensions"**: the source says "total de-indexation"; restriction to basic pensions not confirmed.
7. **"Gross equivalent 25–30 bn €"**: rather 23–28 bn €; marginal rate 37 % (CSG/CRDS/CASA 9.1 % + 30 % income tax) to 48 % (41 % bracket).

## (c) Method weaknesses, by impact (reviewer's estimates)

1. **Tail of the distribution: +20 to +25 %.** α 3.38 matches median and D9 but gives a mean of 4 175 € instead of 4 470 €; the missing mass is entirely above the threshold. A two-piece Pareto (3.38 up to 3 530 €, ≈ 2.7 above) matches all three: 1.10 M affected and 18.5 bn €.
2. **Heterogeneous pension share: −10 to −15 %.** A uniform 55 % share means the cut equals the whole excess up to 8 900 €/CU. In reality, near-100 % pension households coexist with households with a working spouse or large wealth whose pension is below the excess. The pension share falls from 85.8 % in [D6; D8[ to 65.6 % above D8, probably ≈ 50 % before tax above the threshold. Falling and dispersed share: ≈ 16 bn €.
3. **"Cut after tax = net saving": −10 %.** True in consolidated accounts when the cut is partial; wrong for fully withdrawn pensions, where the disposable-income loss is the pension net of the marginal (37–48 %), not average (≈ 20 %), rate. Corrected: ≈ 14 bn €. The saving accrues to pension schemes (CNAV, civil service and mostly Agirc-Arrco), while the State loses income tax and social security loses CSG.
4. **2022 → 2025 uprating: +8 to +12 %.** +8 % matches prices, but pensions grew ≈ 10.5–11 % (basic +0.8 %, +5.3 %, +2.2 % after +4 % in July 2022; Agirc-Arrco +5.12 %, +4.9 %, +1.6 %) and headcount ≈ 3 %. Effect: 1.16–1.20 M affected, ≈ 15–15.6 bn € after corrections 1–3.
5. **0.85 CU per retiree: ±5 to 10 %.** Plausible but unsourced.
6. **Consistency with individual pensions (DREES fiche 05, end 2020).** 8 % of retirees above 3 000 € gross (14 % of men, 3 % of women), 3.3 % of men above 4 500 €; top 1 % (> 5 150 €) averages 6 470 €. The model implies ≈ 3 100 € gross per affected retiree for 6.5 % of retirees, ≈ 71 % of the maximum possible; plausible but rather high (2 700–3 000 € retained). Households above the threshold through pensions alone are rare (≈ 5 200 € gross single, ≈ 7 400 € couple): most are affected through wealth or a working spouse.

| Step | Net saving |
|---|---|
| Central variant | 14.6 bn € |
| Tail corrected (two-piece Pareto) | ≈ 18.5 bn € |
| Falling, dispersed pension share | ≈ 16 bn € |
| Marginal rate for fully withdrawn pensions | ≈ 14 bn € |
| Nominal uprating and headcount | ≈ 15–15.5 bn € |

Range 12.8–17 bn € by pension-share profile; 11–19 bn € with CU and threshold uncertainty. Static, before behaviour.

## (d) Requested text corrections (all applied to the report and page)

Range 11–19 bn €; "public finances / pension schemes" rather than "the State"; gross 23–28 bn € = 6–7 % of pensions; corrected threshold; D8 defined; Pareto caveats; pension share before tax; marginal-rate caveat; uprating caveat; top 1 % sentence rewritten; added limits (Agirc-Arrco, out-of-scope retirees, individual right made dependent on the household, behaviour 20–30 %, under-captured wealth income, 100 % marginal rate zone); legal section re-qualified as a benefit reduction (equality, ECHR Protocol 1 art. 1; Valkov and Koufaki-type case law; 2012-662 DC to be verified); precise attribution of comparisons.

## Sources consulted by the reviewer

- DREES fiche 09: <https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Fiche%2009%20-%20Le%20niveau%20de%20vie%20des%20retrait%C3%A9s.pdf>
- DREES fiche 05: <https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Fiche%2005%20-%20Le%20niveau%20des%20pensions.pdf>
- DREES overview: <https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Vue%20d%27ensemble.pdf>
- Insee, very high incomes: <https://www.insee.fr/fr/statistiques/7941389?sommaire=7941491>
- Meilleurtaux, Oct. 2026: <https://placement.meilleurtaux.com/retraite/actualites/2026-octobre/retraites-3-pistes-deconomies-et-leurs-effets-en-2027.html>
- OFCE, 9 Jan. 2025: <https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250109_PM/>
