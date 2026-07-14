"""Final Statistics Python Application.

A single beginner-friendly app that covers the statistics topics from this
folder: descriptive statistics, sampling, distributions, estimation,
confidence intervals, hypothesis testing, proportions, chi-square ideas,
correlation, regression, bootstrap methods, and practice problems.
"""

from __future__ import annotations

import math
import statistics as stats
from collections import Counter
from typing import Callable, Iterable

import numpy as np
import pandas as pd


Z_TABLE = {
    0.90: 1.645,
    0.95: 1.960,
    0.99: 2.576,
}


def as_array(data: Iterable[float]) -> np.ndarray:
    arr = np.asarray(list(data), dtype=float)
    if arr.size == 0:
        raise ValueError("data must contain at least one value")
    return arr


def normal_cdf(z: float) -> float:
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))


def percentile(data: Iterable[float], q: float) -> float:
    return float(np.percentile(as_array(data), q))


def describe_data(data: Iterable[float]) -> dict[str, float | list[float]]:
    arr = as_array(data)
    counts = Counter(arr)
    highest = max(counts.values())
    modes = sorted(float(value) for value, count in counts.items() if count == highest)
    mean = float(arr.mean())
    sample_std = float(arr.std(ddof=1)) if arr.size > 1 else 0.0
    q1 = percentile(arr, 25)
    q3 = percentile(arr, 75)
    centered = arr - mean
    skewness = float(np.mean(centered**3) / (arr.std(ddof=0) ** 3)) if arr.std(ddof=0) else 0.0
    kurtosis = float(np.mean(centered**4) / (arr.std(ddof=0) ** 4) - 3) if arr.std(ddof=0) else 0.0

    return {
        "count": int(arr.size),
        "minimum": float(arr.min()),
        "maximum": float(arr.max()),
        "range": float(arr.max() - arr.min()),
        "mean": mean,
        "median": float(np.median(arr)),
        "mode": modes,
        "population_variance": float(arr.var(ddof=0)),
        "sample_variance": float(arr.var(ddof=1)) if arr.size > 1 else 0.0,
        "population_std": float(arr.std(ddof=0)),
        "sample_std": sample_std,
        "q1": q1,
        "q3": q3,
        "iqr": q3 - q1,
        "coefficient_of_variation_percent": float(sample_std / mean * 100) if mean else 0.0,
        "skewness": skewness,
        "excess_kurtosis": kurtosis,
    }


def bootstrap_ci(
    data: Iterable[float],
    statfunc: Callable[[np.ndarray], float] = np.mean,
    confidence: float = 0.95,
    n_boot: int = 3000,
    seed: int = 42,
) -> tuple[float, float]:
    arr = as_array(data)
    rng = np.random.default_rng(seed)
    boot_stats = np.empty(n_boot)
    for i in range(n_boot):
        sample = rng.choice(arr, size=arr.size, replace=True)
        boot_stats[i] = statfunc(sample)
    alpha = 1 - confidence
    return (
        float(np.percentile(boot_stats, alpha / 2 * 100)),
        float(np.percentile(boot_stats, (1 - alpha / 2) * 100)),
    )


def mean_confidence_interval(data: Iterable[float], confidence: float = 0.95) -> tuple[float, float, float]:
    arr = as_array(data)
    mean = float(arr.mean())
    lo, hi = bootstrap_ci(arr, np.mean, confidence=confidence)
    return mean, lo, hi


def proportion_confidence_interval(successes: int, n: int, confidence: float = 0.95) -> tuple[float, float, float]:
    if n <= 0:
        raise ValueError("sample size must be positive")
    if successes < 0 or successes > n:
        raise ValueError("successes must be between 0 and n")
    if confidence not in Z_TABLE:
        raise ValueError("confidence must be 0.90, 0.95, or 0.99")
    p_hat = successes / n
    se = math.sqrt(p_hat * (1 - p_hat) / n)
    margin = Z_TABLE[confidence] * se
    return p_hat, max(0.0, p_hat - margin), min(1.0, p_hat + margin)


def one_sample_z_test(sample: Iterable[float], hypothesized_mean: float, population_std: float) -> tuple[float, float]:
    arr = as_array(sample)
    z = (arr.mean() - hypothesized_mean) / (population_std / math.sqrt(arr.size))
    p_value = 2 * (1 - normal_cdf(abs(float(z))))
    return float(z), float(p_value)


def two_sample_permutation_test(
    sample_a: Iterable[float],
    sample_b: Iterable[float],
    n_perm: int = 3000,
    seed: int = 42,
) -> tuple[float, float]:
    a = as_array(sample_a)
    b = as_array(sample_b)
    observed = float(a.mean() - b.mean())
    pooled = np.concatenate([a, b])
    rng = np.random.default_rng(seed)
    extreme = 0
    for _ in range(n_perm):
        shuffled = rng.permutation(pooled)
        diff = shuffled[: a.size].mean() - shuffled[a.size :].mean()
        if abs(diff) >= abs(observed):
            extreme += 1
    return observed, float((extreme + 1) / (n_perm + 1))


def paired_bootstrap_test(
    before: Iterable[float],
    after: Iterable[float],
    n_boot: int = 3000,
    seed: int = 42,
) -> tuple[float, float]:
    before_arr = as_array(before)
    after_arr = as_array(after)
    if before_arr.size != after_arr.size:
        raise ValueError("before and after samples must have the same length")
    differences = before_arr - after_arr
    observed = float(differences.mean())
    rng = np.random.default_rng(seed)
    boot_means = np.empty(n_boot)
    for i in range(n_boot):
        boot_means[i] = rng.choice(differences, size=differences.size, replace=True).mean()
    p_value = (np.sum(np.abs(boot_means) >= abs(observed)) + 1) / (n_boot + 1)
    return observed, float(p_value)


def chi_square_independence(table: Iterable[Iterable[int]]) -> tuple[float, int, np.ndarray]:
    observed = np.asarray(list(table), dtype=float)
    row_totals = observed.sum(axis=1, keepdims=True)
    col_totals = observed.sum(axis=0, keepdims=True)
    total = observed.sum()
    expected = row_totals @ col_totals / total
    chi_square = np.sum((observed - expected) ** 2 / expected)
    dof = (observed.shape[0] - 1) * (observed.shape[1] - 1)
    return float(chi_square), int(dof), expected


def correlation_and_covariance(x: Iterable[float], y: Iterable[float]) -> tuple[float, float]:
    x_arr = as_array(x)
    y_arr = as_array(y)
    if x_arr.size != y_arr.size:
        raise ValueError("x and y must have the same length")
    covariance = float(np.cov(x_arr, y_arr, ddof=1)[0, 1])
    correlation = float(np.corrcoef(x_arr, y_arr)[0, 1])
    return covariance, correlation


def linear_regression(x: Iterable[float], y: Iterable[float]) -> tuple[float, float, float]:
    x_arr = as_array(x)
    y_arr = as_array(y)
    if x_arr.size != y_arr.size:
        raise ValueError("x and y must have the same length")
    slope, intercept = np.polyfit(x_arr, y_arr, 1)
    r_value = np.corrcoef(x_arr, y_arr)[0, 1]
    return float(slope), float(intercept), float(r_value)


def print_section(title: str) -> None:
    print("\n" + "=" * 72)
    print(title)
    print("=" * 72)


def demo_descriptive_statistics() -> None:
    print_section("1. Descriptive Statistics")
    data = [45, 50, 55, 60, 60, 65, 70, 75, 80, 95]
    summary = describe_data(data)
    print("Data:", data)
    for key, value in summary.items():
        print(f"{key.replace('_', ' ').title()}: {value}")
    print("\nPandas describe():")
    print(pd.Series(data).describe())


def demo_sampling() -> None:
    print_section("2. Population, Sample, Parameter, Statistic")
    population = np.arange(1, 5001)
    rng = np.random.default_rng(10)
    sample = rng.choice(population, size=200, replace=False)
    print(f"Population size: {len(population)}")
    print(f"Sample size: {len(sample)}")
    print(f"Population mean parameter: {population.mean():.2f}")
    print(f"Sample mean statistic: {sample.mean():.2f}")


def demo_distributions() -> None:
    print_section("3. Normal and Standard Normal Distribution")
    x = 175
    mu = 160
    sigma = 10
    z = (x - mu) / sigma
    print(f"Standardization: z = (x - mu) / sigma = ({x} - {mu}) / {sigma} = {z:.2f}")
    print(f"P(X <= {x}) = P(Z <= {z:.2f}) = {normal_cdf(z):.4f}")
    print("Empirical rule: about 68%, 95%, and 99.7% lie within 1, 2, and 3 standard deviations.")


def demo_estimation() -> None:
    print_section("4. Estimation and Confidence Intervals")
    data = [52, 49, 51, 55, 48, 50, 53, 54, 47, 50]
    mean, lo, hi = mean_confidence_interval(data)
    p_hat, p_lo, p_hi = proportion_confidence_interval(successes=40, n=160)
    print(f"Mean point estimate: {mean:.2f}")
    print(f"Bootstrap 95% CI for population mean: ({lo:.2f}, {hi:.2f})")
    print(f"Proportion point estimate: {p_hat:.3f}")
    print(f"Approximate 95% CI for population proportion: ({p_lo:.3f}, {p_hi:.3f})")


def demo_hypothesis_testing() -> None:
    print_section("5. Hypothesis Testing")
    sample = [51, 53, 49, 55, 52, 50, 54, 56, 48, 53]
    z, p_value = one_sample_z_test(sample, hypothesized_mean=50, population_std=4)
    print("H0: population mean = 50")
    print("Ha: population mean is different from 50")
    print(f"z statistic: {z:.3f}")
    print(f"two-sided p-value: {p_value:.4f}")
    print("Decision at alpha=0.05:", "reject H0" if p_value < 0.05 else "fail to reject H0")


def demo_inferential_methods() -> None:
    print_section("6. Permutation, Paired Bootstrap, and Chi-Square Tests")
    rng = np.random.default_rng(7)
    group_a = rng.normal(loc=14.0, scale=2.0, size=18)
    group_b = rng.normal(loc=15.5, scale=2.0, size=16)
    diff, p_value = two_sample_permutation_test(group_a, group_b)
    before = rng.normal(loc=98, scale=5, size=20)
    after = before + rng.normal(loc=-1.5, scale=3.0, size=20)
    paired_diff, paired_p = paired_bootstrap_test(before, after)
    table = [[30, 10], [20, 25]]
    chi_square, dof, expected = chi_square_independence(table)
    print(f"Two-sample observed mean difference: {diff:.3f}")
    print(f"Two-sample permutation p-value: {p_value:.4f}")
    print(f"Paired mean difference before-after: {paired_diff:.3f}")
    print(f"Paired bootstrap p-value: {paired_p:.4f}")
    print(f"Chi-square statistic: {chi_square:.3f}, degrees of freedom: {dof}")
    print("Expected counts:")
    print(np.round(expected, 2))


def demo_relationships() -> None:
    print_section("7. Covariance, Correlation, and Linear Regression")
    x = np.arange(1, 11)
    y = np.array([3, 5, 7, 10, 11, 14, 15, 18, 20, 21])
    covariance, correlation = correlation_and_covariance(x, y)
    slope, intercept, r_value = linear_regression(x, y)
    print(f"Covariance: {covariance:.3f}")
    print(f"Correlation r: {correlation:.3f}")
    print(f"Regression line: y = {slope:.3f}x + {intercept:.3f}")
    print(f"Regression r value: {r_value:.3f}")


def demo_bootstrap() -> None:
    print_section("8. Bootstrap Confidence Interval")
    rng = np.random.default_rng(12)
    skewed_data = rng.exponential(scale=3.0, size=40)
    lo, hi = bootstrap_ci(skewed_data, np.median)
    print(f"Sample median: {np.median(skewed_data):.2f}")
    print(f"Bootstrap 95% CI for median: ({lo:.2f}, {hi:.2f})")


def practice_set() -> None:
    print_section("9. Practice Set")
    print("A. Calculate mean, median, mode, range, variance, and standard deviation:")
    print("   [5, 10, 15, 20, 25]")
    print("B. Explain why the median is better than the mean here:")
    print("   [100, 105, 110, 115, 500]")
    print("C. Convert X=170, mu=160, sigma=10 to a z-score.")
    print("D. Build a 95% confidence interval for 40 successes out of 160 trials.")
    print("E. State H0 and Ha before running any hypothesis test.")


def run_all() -> None:
    demo_descriptive_statistics()
    demo_sampling()
    demo_distributions()
    demo_estimation()
    demo_hypothesis_testing()
    demo_inferential_methods()
    demo_relationships()
    demo_bootstrap()
    practice_set()


def menu() -> None:
    options = {
        "1": ("Descriptive statistics", demo_descriptive_statistics),
        "2": ("Population and sampling", demo_sampling),
        "3": ("Normal distributions", demo_distributions),
        "4": ("Estimation and confidence intervals", demo_estimation),
        "5": ("Hypothesis testing", demo_hypothesis_testing),
        "6": ("Inferential tests", demo_inferential_methods),
        "7": ("Correlation and regression", demo_relationships),
        "8": ("Bootstrap methods", demo_bootstrap),
        "9": ("Practice set", practice_set),
        "10": ("Run all topics", run_all),
        "0": ("Exit", None),
    }

    while True:
        print("\nFinal Statistics Python Application")
        for key, (label, _) in options.items():
            print(f"{key}. {label}")
        choice = input("Choose a topic: ").strip()
        if choice == "0":
            print("Goodbye.")
            return
        action = options.get(choice)
        if action is None:
            print("Invalid choice. Try again.")
            continue
        action[1]()


if __name__ == "__main__":
    menu()
