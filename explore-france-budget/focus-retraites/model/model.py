"""
Pensions paid to retirees who already have high incomes without their pension (France).

Reproduces every figure of the study. Pure numpy, deterministic.
    python3 model.py

Inputs (all public):
  DREES, "Les retraités et les retraites" 2025, fiche 09 (ERFS 2022):
    - 2.883 M retirees above D8 of the whole population (niveau de vie > 2 940 EUR/month)
    - mean 4 470 EUR, median 3 610 EUR within that group
    - top 10 % of retirees above 3 530 EUR/month
    - households with a retiree, above D8: pensions 65.6 % of disposable income,
      activity 28.4 %, wealth 29.6 %, direct taxes -24.6 %
  Insee, "Tres hauts revenus" (RPM 2024, Filosofi 2021), income before redistribution per
    consumption unit (CU): median 24 800, D9 50 140, top 1 % 121 370, top 0.1 % 332 420 EUR/year.

Units: "niveau de vie" = disposable income per consumption unit (Insee/OECD-modified scale:
1 for the first adult, 0.5 per other person aged 14+, 0.3 per child under 14).
"""
import numpy as np
from math import erf, log, sqrt

N8, D8, D9_RET = 2.883e6, 2940.0, 3530.0      # DREES 2022
M = 40_000                                    # quantile grid
U = (np.arange(M) + 0.5) / M
Z = np.array([-1.59, -0.97, -0.59, -0.28, 0, 0.28, 0.59, 0.97, 1.59])  # 9 equal-weight normal quantiles


def pareto(alpha):
    """Single Pareto above D8 (first version of the study)."""
    return D8 * (1 - U) ** (-1 / alpha)


def pareto_two_piece(a1=3.38, a2=2.7):
    """Two-piece Pareto: a1 up to 3 530 EUR, a2 above. Fits median, D9 of retirees and mean."""
    p1 = 1 - (D8 / D9_RET) ** a1
    return np.where(U < p1, D8 * (1 - U) ** (-1 / a1), D9_RET * ((1 - U) / (1 - p1)) ** (-1 / a2))


# ---------------------------------------------------------------------------------------------
# Part 1. First approach: cap each retiree's total standard of living at a threshold T
#         (single person earning 80 000 EUR gross/year ~ 4 330 EUR/month after income tax),
#         removing the pension for the part above T (never more than the pension).
# ---------------------------------------------------------------------------------------------
def cap_model(T_2025=4330, alpha=3.38, share=0.55, cap=3500, uc=0.85, infl=1.08):
    x = pareto(alpha)
    t = T_2025 / infl                       # threshold in 2022 EUR
    sel = x > t
    w = N8 / M
    p = np.minimum(share * x[sel], cap)     # after-tax pension per CU
    cut = np.minimum(p, x[sel] - t)
    n = sel.sum() * w
    return dict(retirees=n, net_bn=(cut * uc).sum() * w * 12 * infl / 1e9,
                pension_pp=p.mean() * uc * infl, other_pp=(x[sel] - p).mean() * uc * infl,
                cut_pp=cut.mean() * uc * infl, cut_share=cut.sum() / p.sum())


# ---------------------------------------------------------------------------------------------
# Part 2. Final approach (the artifact): pensions paid to retirees whose income EXCLUDING
#         the pension, before income tax, per CU, exceeds N.
# ---------------------------------------------------------------------------------------------
GROW, HEAD, UC, CAP = 1.10, 1.03, 0.85, 5000   # 2022->2025 pension growth, headcount, CU per retiree, gross pension cap per CU
SD, MA, MB = 0.18, 0.67, 0.32                  # pension share: mean MA - MB*k (k in [0,1]), dispersion SD


def build(sd=SD, ma=MA, mb=MB):
    x = pareto_two_piece()
    k = np.minimum(1, (x - D8) / 6000)
    y = x / (1 - (0.15 + 0.10 * k))                      # pre-tax income per CU (avg direct tax 15 -> 25 %)
    s = np.clip((ma - mb * k)[:, None] + sd * Z[None, :], 0.05, 0.97)
    Y = y[:, None] * np.ones_like(s)
    pg = np.minimum(s * Y, CAP)                          # gross pension per CU
    other = Y - pg
    w = N8 * HEAD / (M * len(Z))
    return pg * GROW, other * GROW, w, pg.sum() / Y.sum()


def above(N, pg, other, w):
    sel = other > N
    n = sel.sum() * w
    gross = (pg * sel).sum() * w * UC * 12
    marginal = np.where(other < 7000, 0.391, 0.501)       # CSG/CRDS/CASA 9.1 % + IR 30 % or 41 %
    net = (pg * (1 - marginal) * sel).sum() * w * UC * 12
    return dict(retirees=n, gross_bn=gross / 1e9, net_bn=net / 1e9,
                pension_pp=gross / n / 12 if n else 0, other_pc=(other * sel).sum() / sel.sum() if n else 0)


def top_percent(N_month_2025, growth_2021_2025=1.13):
    """Share of the French population above N (income before redistribution per CU), Insee 2021."""
    a = N_month_2025 * 12 / growth_2021_2025
    if a < 50140:                                   # lognormal through median and D9
        return 50 * (1 - erf(log(a / 24800) / 0.549 / sqrt(2)))
    if a < 121370:                                  # Pareto D9 -> top 1 %
        return 10 * (a / 50140) ** -2.605
    return (a / 121370) ** -2.285                   # Pareto top 1 % -> top 0.1 %


if __name__ == "__main__":
    print("PART 1 - cap on total standard of living (threshold 4 330 EUR/month)")
    for alpha in (3.38, 2.92):
        for share, cap in ((0.55, 3500), (0.65, 4500)):
            r = cap_model(alpha=alpha, share=share, cap=cap)
            print(f"  alpha={alpha} share={share} cap={cap}: {r['retirees']/1e6:.2f} M retirees, "
                  f"cut {r['cut_pp']:.0f} EUR/month ({r['cut_share']:.0%} of pension), net {r['net_bn']:.1f} bn EUR")

    pg, other, w, share = build()
    print(f"\nPART 2 - pensions of retirees with high non-pension income (calibrated pension share {share:.3f}, target 0.526)")
    print("  threshold | retirees | gross bn | net bn | avg gross pension | avg other income | top % of population")
    for N in (3000, 4000, 5000, 5300, 6000, 8000, 10000, 15000):
        r = above(N, pg, other, w)
        print(f"  >{N:>6} | {r['retirees']/1e6:5.2f} M | {r['gross_bn']:5.1f} | {r['net_bn']:4.1f} | "
              f"{r['pension_pp']:5.0f} | {r['other_pc']:6.0f} | top {top_percent(N):.1f} %")

    print("\n  Bands (gross pensions, bn EUR/year)")
    cuts = [3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 15000, None]
    for lo, hi in zip(cuts[:-1], cuts[1:]):
        a = above(lo, pg, other, w)
        b = above(hi, pg, other, w) if hi else dict(retirees=0, gross_bn=0)
        rng = f"top {top_percent(hi):.1f}-{top_percent(lo):.1f} %" if hi else f"top {top_percent(lo):.1f} %"
        print(f"  {lo:>6}-{hi or 'inf':>6}: {(a['retirees']-b['retirees'])/1e3:4.0f} k retirees, "
              f"{a['gross_bn']-b['gross_bn']:4.1f} bn  ({rng})")

    print("\n  Sensitivity (dispersion x mean profile) at N = 3 000 / 5 000 / 10 000")
    for sd in (0.12, 0.18, 0.24):
        for ma, mb in ((0.62, 0.25), (0.67, 0.32)):
            pg2, o2, w2, _ = build(sd, ma, mb)
            print(f"  sd={sd} mean={ma}-{mb}k: " + " | ".join(
                f"{above(N, pg2, o2, w2)['gross_bn']:.1f} bn" for N in (3000, 5000, 10000)))
