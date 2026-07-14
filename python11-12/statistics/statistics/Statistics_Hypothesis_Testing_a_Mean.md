## Statistics - Hypothesis Testing a Mean

One-sample test for a population mean $\mu$. With unknown variance use $t$ statistic:
$$T=\frac{\bar X-\mu_0}{S/\sqrt{n}}\sim t_{n-1}\ \text{(approximately)}$$

Decision rules:
- Two-sided: reject $H_0:\mu=\mu_0$ if $|T|>t_{1-\alpha/2,\,n-1}$.
- One-sided: use $t_{1-\alpha,\,n-1}$ critical values.

For large $n$, the $t$ and normal tests converge; use CLT-based $z$ when $\sigma$ known.

Include CI and effect-size (e.g., Cohen's d) to report practical significance.
