"""Monte Carlo experiment of the essay: two service processes with E[X] = 10 min.

A ~ U(8, 12), B ~ U(2, 18). Reproduces the group's original Table II (Python's
Mersenne Twister, seeds 12345 for A and 67890 for B, random.uniform) and adds:
  * P(X > 14) with a 95 % binomial confidence interval,
  * the histogram of the 10 000 replications (Fig. 1),
  * the running mean with its 95 % confidence band (Fig. 2),
  * a common-random-numbers (CRN) comparison of D = X_A - X_B.

Usage: python -I experimento.py <figures-dir> <results.json>
"""
import json
import math
import random
import statistics
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

N = 10_000
SIZES = (100, 1_000, 10_000)
LIMIT = 14.0
SCEN = {"A": (8.0, 12.0, 12345), "B": (2.0, 18.0, 67890)}
CRN_SEED = 12345  # the same U stream drives both processes under CRN

# Pastel palette (academic-visual-builder): fills and deeper lines.
BLUE, BLUE_D = "#B9CBF0", "#8FA8E0"
CORAL, CORAL_D = "#F7C3B6", "#EE9F8C"
INK = "#2B2B38"


def t975(df: int) -> float:
    """Student t 0.975 quantile by the Cornish-Fisher expansion (error < 1e-4 for df >= 10)."""
    z = 1.959963984540054
    g1 = (z**3 + z) / 4
    g2 = (5 * z**5 + 16 * z**3 + 3 * z) / 96
    g3 = (3 * z**7 + 19 * z**5 + 17 * z**3 - 15 * z) / 384
    return z + g1 / df + g2 / df**2 + g3 / df**3


def summary(xs):
    n = len(xs)
    m = statistics.fmean(xs)
    v = statistics.variance(xs)
    se = math.sqrt(v / n)
    h = t975(n - 1) * se
    return {"n": n, "mean": m, "var": v, "se": se, "t": t975(n - 1), "ci": [m - h, m + h], "ci_width": 2 * h}


def draws(a, b, seed):
    rng = random.Random(seed)
    return [rng.uniform(a, b) for _ in range(N)]


def main(fig_dir: Path, out_json: Path) -> None:
    fig_dir.mkdir(parents=True, exist_ok=True)
    data = {k: draws(a, b, s) for k, (a, b, s) in SCEN.items()}
    res = {"theory": {}, "table": {}, "exceed": {}, "crn": {}}
    for k, (a, b, _) in SCEN.items():
        res["theory"][k] = {"mean": (a + b) / 2, "var": (b - a) ** 2 / 12,
                            "p_exceed": max(0.0, (b - LIMIT) / (b - a))}
        res["table"][k] = {str(n): summary(data[k][:n]) for n in SIZES}
        cnt = sum(x > LIMIT for x in data[k])
        p = cnt / N
        h = 1.959963984540054 * math.sqrt(p * (1 - p) / N)
        res["exceed"][k] = {"count": cnt, "p": p, "ci": [p - h, p + h]}

    # CRN: independent pairs reuse the two streams above; CRN pairs share one U stream.
    d_ind = [xa - xb for xa, xb in zip(data["A"], data["B"])]
    rng = random.Random(CRN_SEED)
    us = [rng.random() for _ in range(N)]
    d_crn = [(8 + 4 * u) - (2 + 16 * u) for u in us]
    res["crn"] = {
        "theory_var_ind": 16 / 12 + 256 / 12,
        "theory_var_crn": (4 - 16) ** 2 / 12,
        "independent": summary(d_ind),
        "crn": summary(d_crn),
        "corr_crn": statistics.correlation([8 + 4 * u for u in us], [2 + 16 * u for u in us]),
        "corr_ind": statistics.correlation(data["A"], data["B"]),
    }
    res["crn"]["var_reduction"] = 1 - res["crn"]["crn"]["var"] / res["crn"]["independent"]["var"]

    plt.rcParams.update({"font.size": 8, "font.family": "serif", "axes.edgecolor": INK,
                         "axes.labelcolor": INK, "xtick.color": INK, "ytick.color": INK})

    # Fig. 1: histogram of the 10 000 replications per process.
    fig, ax = plt.subplots(figsize=(3.45, 2.3), dpi=300)
    bins = [2 + 0.5 * i for i in range(33)]
    ax.hist(data["B"], bins=bins, color=CORAL, edgecolor=CORAL_D, linewidth=0.4, label="B ~ U(2, 18)")
    ax.hist(data["A"], bins=bins, color=BLUE, edgecolor=BLUE_D, linewidth=0.4, alpha=0.9, label="A ~ U(8, 12)")
    ax.axvline(LIMIT, color=INK, linestyle="--", linewidth=0.9)
    ax.axvline(10, color=INK, linestyle=":", linewidth=0.9)
    ax.text(LIMIT + 0.2, ax.get_ylim()[1] * 0.60, "límite\n14 min", color=INK, fontsize=7)
    ax.text(4.0, ax.get_ylim()[1] * 0.60, "E[X] = 10 →", color=INK, fontsize=7)
    ax.set_xlabel("Tiempo de servicio (min)")
    ax.set_ylabel("Frecuencia (de 10 000)")
    ax.legend(frameon=False, fontsize=7, loc="lower center", bbox_to_anchor=(0.5, 1.0), ncol=2)
    ax.spines[["top", "right"]].set_visible(False)
    fig.tight_layout()
    fig.savefig(fig_dir / "fig1-histograma.png")
    plt.close(fig)

    # Fig. 2: running mean with the 95 % confidence band, n = 10 ... 10 000.
    fig, ax = plt.subplots(figsize=(3.45, 2.3), dpi=300)
    for k, fill, line in (("B", CORAL, CORAL_D), ("A", BLUE, BLUE_D)):
        xs = data[k]
        ns, ms, lo, hi = [], [], [], []
        s = s2 = 0.0
        for i, x in enumerate(xs, 1):
            s += x
            s2 += x * x
            if i >= 10:
                m = s / i
                v = (s2 - i * m * m) / (i - 1)
                h = t975(i - 1) * math.sqrt(v / i)
                ns.append(i); ms.append(m); lo.append(m - h); hi.append(m + h)
        ax.fill_between(ns, lo, hi, color=fill, alpha=0.8, linewidth=0, label=f"IC 95 % {k}")
        ax.plot(ns, ms, color=line, linewidth=0.9, label=f"media acumulada {k}")
    ax.axhline(10, color=INK, linestyle=":", linewidth=0.9)
    ax.set_xscale("log")
    ax.set_ylim(6, 14)
    ax.set_xlabel("Número de réplicas n (escala log)")
    ax.set_ylabel("Media estimada (min)")
    ax.legend(frameon=False, fontsize=6.5, ncol=2, loc="lower right")
    ax.spines[["top", "right"]].set_visible(False)
    fig.tight_layout()
    fig.savefig(fig_dir / "fig2-convergencia.png")
    plt.close(fig)

    out_json.write_text(json.dumps(res, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
