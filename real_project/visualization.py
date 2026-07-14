import os

import pandas as pd

os.environ.setdefault("MPLCONFIGDIR", os.path.join(os.getcwd(), ".matplotlib"))

import matplotlib.pyplot as plt


DATA_FILE = "StudentData.xlsx"


def add_value_labels(ax, values):
    for index, value in enumerate(values):
        ax.text(index, value, str(value), ha="center", va="bottom", fontsize=9)


df = pd.read_excel(DATA_FILE)

fig, axes = plt.subplots(2, 3, figsize=(16, 9))
fig.suptitle("Student Data Visualizations", fontsize=18, fontweight="bold")

# 1. Bar Chart: final marks by student
axes[0, 0].bar(df["Name"], df["FinalMarks"], color="#4c78a8")
axes[0, 0].set_title("Bar Chart: Final Marks")
axes[0, 0].set_xlabel("Student")
axes[0, 0].set_ylabel("Final Marks")
add_value_labels(axes[0, 0], df["FinalMarks"])

# 2. Line Chart: marks comparison by student
axes[0, 1].plot(df["Name"], df["InternalMarks"], marker="o", label="Internal Marks")
axes[0, 1].plot(df["Name"], df["FinalMarks"], marker="o", label="Final Marks")
axes[0, 1].set_title("Line Chart: Marks Comparison")
axes[0, 1].set_xlabel("Student")
axes[0, 1].set_ylabel("Marks")
axes[0, 1].legend()

# 3. Histogram: final marks distribution
axes[0, 2].hist(df["FinalMarks"], bins=5, color="#f58518", edgecolor="black")
axes[0, 2].set_title("Histogram: Final Marks")
axes[0, 2].set_xlabel("Final Marks")
axes[0, 2].set_ylabel("Frequency")

# 4. Scatter Plot: study hours vs final marks
axes[1, 0].scatter(df["StudyHours"], df["FinalMarks"], color="#54a24b", s=100)
for _, row in df.iterrows():
    axes[1, 0].annotate(row["Name"], (row["StudyHours"], row["FinalMarks"]), xytext=(5, 5), textcoords="offset points")
axes[1, 0].set_title("Scatter Plot: Study Hours vs Final Marks")
axes[1, 0].set_xlabel("Study Hours")
axes[1, 0].set_ylabel("Final Marks")

# 5. Box Plot: numeric student performance columns
box_columns = ["Attendance", "StudyHours", "InternalMarks", "FinalMarks"]
axes[1, 1].boxplot([df[column] for column in box_columns], tick_labels=box_columns)
axes[1, 1].set_title("Box Plot: Student Metrics")
axes[1, 1].set_ylabel("Values")
axes[1, 1].tick_params(axis="x", rotation=20)

# 6. Heatmap: correlation between numeric columns
numeric_columns = ["Attendance", "StudyHours", "InternalMarks", "FinalMarks"]
correlation = df[numeric_columns].corr()
heatmap = axes[1, 2].imshow(correlation, cmap="coolwarm", vmin=-1, vmax=1)
axes[1, 2].set_title("Heatmap: Correlation")
axes[1, 2].set_xticks(range(len(numeric_columns)))
axes[1, 2].set_yticks(range(len(numeric_columns)))
axes[1, 2].set_xticklabels(numeric_columns, rotation=45, ha="right")
axes[1, 2].set_yticklabels(numeric_columns)

for row_index in range(len(numeric_columns)):
    for column_index in range(len(numeric_columns)):
        axes[1, 2].text(
            column_index,
            row_index,
            f"{correlation.iloc[row_index, column_index]:.2f}",
            ha="center",
            va="center",
            color="black",
        )

fig.colorbar(heatmap, ax=axes[1, 2], fraction=0.046, pad=0.04)

plt.tight_layout()
plt.savefig("student_visualizations.png", dpi=300, bbox_inches="tight")
plt.show()
