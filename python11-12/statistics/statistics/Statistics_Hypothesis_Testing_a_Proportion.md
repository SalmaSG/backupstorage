## Statistics - Hypothesis Testing a Proportion

One-sample test for a population proportion $p$ with null $p_0$.

Test statistic (large-sample):
$$Z=\frac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$$
which is approximately $N(0,1)$ under $H_0$.

Decisions:
- Two-sided: reject if $|Z|>z_{1-\alpha/2}$.
- One-sided: reject if $Z>z_{1-\alpha}$ or $Z<-z_{1-\alpha}$ depending on direction.

For small samples or rare events, use exact (binomial) test or Wilson intervals.
