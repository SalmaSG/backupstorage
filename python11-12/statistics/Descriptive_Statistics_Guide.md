# Descriptive Statistics Guide for Students

## Introduction
Descriptive statistics are methods used to summarize and describe the main features of data. Unlike inferential statistics, descriptive statistics don't attempt to reach conclusions beyond the data they analyze; they simply describe what is.

---

## 1. Measures of Central Tendency

### What is Central Tendency?
Central tendency measures describe where the "center" or "average" of a dataset lies. These are the most common descriptive statistics.

#### **Mean (Average)**
- **Definition**: The sum of all values divided by the number of values
- **Formula**: Mean = Σ(x) / n
- **When to use**: Best for normally distributed data without outliers
- **Example**: 
  - Data: [10, 20, 30, 40]
  - Mean = (10+20+30+40)/4 = 25

#### **Median (Middle Value)**
- **Definition**: The middle value when data is sorted in order
- **When to use**: Best when data has outliers; more robust than mean
- **Example**:
  - Data: [10, 20, 30, 40, 50]
  - Median = 30 (middle value)
  - Data: [10, 20, 30, 40] (even count)
  - Median = (20+30)/2 = 25

#### **Mode (Most Frequent)**
- **Definition**: The value that appears most often in a dataset
- **When to use**: Useful for categorical data or when identifying the most common value matters
- **Example**:
  - Data: [10, 20, 20, 30, 30, 30]
  - Mode = 30 (appears 3 times)

---

## 2. Measures of Dispersion (Spread)

### Why Measure Spread?
Two datasets can have the same mean but very different distributions. Dispersion measures show how spread out the data is.

#### **Range**
- **Definition**: The difference between the maximum and minimum values
- **Formula**: Range = Max - Min
- **Example**:
  - Data: [10, 20, 30, 40, 50]
  - Range = 50 - 10 = 40

#### **Variance (σ²)**
- **Definition**: The average of squared differences from the mean
- **Formula**: Variance = Σ(x - Mean)² / n
- **Interpretation**: Larger variance = more spread out data
- **Example**:
  - Data: [10, 20, 30]
  - Mean = 20
  - Variance = ((10-20)² + (20-20)² + (30-20)²) / 3 = 67

#### **Standard Deviation (σ)**
- **Definition**: The square root of variance
- **Formula**: SD = √Variance
- **Interpretation**: Shows typical distance from the mean
- **Example**:
  - If Variance = 67, then SD ≈ 8.2

#### **Coefficient of Variation (CV)**
- **Definition**: Standard deviation relative to the mean (as percentage)
- **Formula**: CV = (SD / Mean) × 100
- **When to use**: Comparing spread across datasets with different means

---

## 3. Measures of Position

### Quartiles and Percentiles
These divide the dataset into sections:

#### **Quartiles**
- **Q1 (First Quartile)**: 25th percentile - 25% of data below this
- **Q2 (Second Quartile)**: 50th percentile - the median
- **Q3 (Third Quartile)**: 75th percentile - 75% of data below this
- **IQR (Interquartile Range)**: Q3 - Q1 (middle 50% of data)

#### **Percentiles**
- Show the value below which a certain percentage of observations fall
- Example: 90th percentile means 90% of data falls below this value

---

## 4. Measures of Shape

#### **Skewness**
- **Definition**: Measures asymmetry of the distribution
- **Types**:
  - **Positive Skew**: Tail extends to the right (mean > median)
  - **Negative Skew**: Tail extends to the left (mean < median)
  - **Zero Skew**: Symmetrical distribution

#### **Kurtosis**
- **Definition**: Measures the "tailedness" of the distribution
- **Types**:
  - **High Kurtosis**: Sharp peak, heavy tails (extreme values likely)
  - **Low Kurtosis**: Flatter distribution, lighter tails

---

## 5. Correlation and Covariance

#### **Covariance**
- **Definition**: Measures how two variables change together
- **Formula**: Cov(X,Y) = Σ((x - Mean_x)(y - Mean_y)) / n
- **Interpretation**: 
  - Positive: Variables move in same direction
  - Negative: Variables move in opposite directions
  - Zero: No linear relationship

#### **Correlation Coefficient (r)**
- **Definition**: Standardized covariance, ranges from -1 to +1
- **Formula**: r = Covariance(X,Y) / (SD_x × SD_y)
- **Interpretation**:
  - r = +1: Perfect positive correlation
  - r = 0: No correlation
  - r = -1: Perfect negative correlation

---

## 6. Python Implementation Examples

### Using NumPy
```python
import numpy as np

data = [10, 20, 30, 40, 50]

# Central Tendency
mean = np.mean(data)
median = np.median(data)

# Dispersion
std_dev = np.std(data)
variance = np.var(data)
range_val = np.max(data) - np.min(data)

print(f"Mean: {mean}")
print(f"Median: {median}")
print(f"Std Dev: {std_dev}")
print(f"Variance: {variance}")
```

### Using Pandas
```python
import pandas as pd

data = pd.Series([10, 20, 30, 40, 50])

# Comprehensive statistics
print(data.describe())
# Returns: count, mean, std, min, 25%, 50%, 75%, max

# Specific statistics
print(f"Mean: {data.mean()}")
print(f"Median: {data.median()}")
print(f"Mode: {data.mode()}")
print(f"Skewness: {data.skew()}")
print(f"Kurtosis: {data.kurtosis()}")
```

### Using SciPy
```python
from scipy import stats

data = [10, 20, 30, 40, 50]

# Descriptive statistics
print(f"Descriptive Stats: {stats.describe(data)}")

# Correlation
x = [1, 2, 3, 4, 5]
y = [2, 4, 6, 8, 10]
corr, p_value = stats.pearsonr(x, y)
print(f"Correlation: {corr}")
```

---

## 7. Common Pitfalls and Tips

### Pitfalls to Avoid:
1. **Using Mean with Skewed Data**: Use median instead when data has outliers
2. **Ignoring Outliers**: Check for extreme values that may distort results
3. **Assuming Correlation = Causation**: Correlation shows relationship, not cause
4. **Not Checking Distribution Shape**: Same mean can hide very different distributions

### Best Practices:
1. Always visualize data with histograms or box plots
2. Report both mean and standard deviation together
3. Consider the data context when choosing statistics
4. Use appropriate measures for your data type (categorical vs. numerical)
5. Report sample size along with statistics

---

## 8. Summary Table

| Measure | Purpose | Best For |
|---------|---------|----------|
| Mean | Center of data | Normally distributed data |
| Median | Center (robust) | Data with outliers |
| Mode | Most common value | Categorical data |
| Range | Total spread | Quick overview |
| Variance | Average squared deviation | Mathematical calculations |
| Std Dev | Typical deviation | Interpreting spread |
| Correlation | Relationship strength | Comparing two variables |

---

## 9. Practice Problems

1. **Dataset**: [5, 10, 15, 20, 25]
   - Calculate: Mean, Median, Mode, Range, Std Dev

2. **Dataset**: [100, 105, 110, 115, 500]
   - Why might median be preferred over mean here?

3. **Two datasets with same mean (50)**:
   - Dataset A: [45, 50, 55]
   - Dataset B: [10, 50, 90]
   - Compare their spreads using standard deviation

---

## References

- Measures of Central Tendency: Khan Academy
- Understanding Variance and Standard Deviation: StatQuest
- Python for Data Analysis: Pandas Documentation

---

**Created**: June 2026  
**Level**: Beginner to Intermediate  
**Topics Covered**: Central Tendency, Dispersion, Position, Shape, Correlation
