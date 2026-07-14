## Statistics - Estimating Population Proportions

For a sample of size $n$ with $X$ successes, the sample proportion is $\hat p=X/n$.

Approximate (Wald) CI for large $n$:
$$\hat p \pm z_{1-\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}$$

Wilson (score) interval is preferred for better coverage with small samples or extreme $\hat p$.

For hypothesis tests on a proportion (one-sample) use the test statistic:
$$Z=\frac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$$
when the null proportion is $p_0$ and sample size is large.
