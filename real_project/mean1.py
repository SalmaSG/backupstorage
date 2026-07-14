import pandas as pd
import numpy as np
from scipy.stats import ttest_1samp
df = pd.read_excel("StudentData.xlsx")

mean_marks = np.mean(df["FinalMarks"])

print("Mean Marks:", mean_marks)
df = pd.read_excel("StudentData.xlsx")

print(df.columns)

std = np.std(df["FinalMarks"])

print(std)

correlation = df[
['StudyHours','FinalMarks']
].corr()

print(correlation)



t_stat,p_value = ttest_1samp(
df['FinalMarks'],
70
)

print(p_value)