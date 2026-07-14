import pandas as pd

df = pd.read_excel("StudentData.xlsx")
print(df["FinalMarks"].mean())
print(df.head())