# Descriptive Statistics Worked Example

## Goal
This file shows how to use descriptive statistics to summarize a small dataset. The goal is to turn raw numbers into a clear description of the data's center, spread, position, and shape.

---

## Dataset

Suppose these are marks scored by 10 students in a statistics quiz:

```text
45, 50, 55, 60, 60, 65, 70, 75, 80, 95
```

Sorted data:

```text
45, 50, 55, 60, 60, 65, 70, 75, 80, 95
```

Number of values:

```text
n = 10
```

---

## 1. Measures of Central Tendency

### Mean

The mean is the average value.

```text
Mean = Sum of all values / Number of values
Mean = (45 + 50 + 55 + 60 + 60 + 65 + 70 + 75 + 80 + 95) / 10
Mean = 655 / 10
Mean = 65.5
```

### Median

The median is the middle value after sorting the data.

Because there are 10 values, the median is the average of the 5th and 6th values.

```text
5th value = 60
6th value = 65
Median = (60 + 65) / 2
Median = 62.5
```

### Mode

The mode is the value that appears most often.

```text
Mode = 60
```

The value 60 appears twice, more than any other value.

---

## 2. Measures of Dispersion

### Range

The range shows the distance between the highest and lowest values.

```text
Range = Maximum - Minimum
Range = 95 - 45
Range = 50
```

### Variance

Variance measures the average squared distance from the mean.

Using population variance:

```text
Mean = 65.5
Variance = Sum of squared deviations / n
Variance = 2022.5 / 10
Variance = 202.25
```

### Standard Deviation

Standard deviation is the square root of variance.

```text
Standard Deviation = sqrt(202.25)
Standard Deviation = 14.22
```

This means the quiz marks typically vary about 14.22 marks from the mean.

---

## 3. Measures of Position

### Minimum and Maximum

```text
Minimum = 45
Maximum = 95
```

### Quartiles

Quartiles divide the data into four parts.

```text
Q1 = 55
Q2 = 62.5
Q3 = 75
```

Here:

- Q1 means about 25% of the marks are below 55.
- Q2 is the median.
- Q3 means about 75% of the marks are below 75.

### Interquartile Range

The interquartile range shows the spread of the middle 50% of the data.

```text
IQR = Q3 - Q1
IQR = 75 - 55
IQR = 20
```

---

## 4. Shape of the Data

The mean is 65.5 and the median is 62.5.

Since the mean is slightly greater than the median, the data may be slightly positively skewed. The high value 95 pulls the mean upward.

---

## 5. Summary Table

| Statistic | Value |
|---|---:|
| Count | 10 |
| Minimum | 45 |
| Maximum | 95 |
| Range | 50 |
| Mean | 65.5 |
| Median | 62.5 |
| Mode | 60 |
| Variance | 202.25 |
| Standard Deviation | 14.22 |
| Q1 | 55 |
| Q3 | 75 |
| IQR | 20 |

---

## 6. Interpretation

The students scored an average of 65.5 marks. The median score is 62.5, so half the students scored below 62.5 and half scored above it. The standard deviation of 14.22 shows that the scores are moderately spread out. The score 95 is noticeably higher than the rest and slightly increases the mean.

---

## 7. Python Code

```python
import statistics as stats

data = [45, 50, 55, 60, 60, 65, 70, 75, 80, 95]

mean = stats.mean(data)
median = stats.median(data)
mode = stats.mode(data)
data_range = max(data) - min(data)
variance = stats.pvariance(data)
standard_deviation = stats.pstdev(data)

print("Count:", len(data))
print("Minimum:", min(data))
print("Maximum:", max(data))
print("Range:", data_range)
print("Mean:", mean)
print("Median:", median)
print("Mode:", mode)
print("Variance:", variance)
print("Standard Deviation:", standard_deviation)
```

Expected output:

```text
Count: 10
Minimum: 45
Maximum: 95
Range: 50
Mean: 65.5
Median: 62.5
Mode: 60
Variance: 202.25
Standard Deviation: 14.221462653327892
```

---

## Practice Task

Use descriptive statistics to summarize this dataset:

```text
12, 15, 18, 18, 20, 22, 25, 30
```

Find:

1. Mean
2. Median
3. Mode
4. Range
5. Variance
6. Standard deviation
