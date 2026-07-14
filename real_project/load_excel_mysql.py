import pandas as pd
from sqlalchemy import create_engine

df = pd.read_excel("StudentData.xlsx")

engine = create_engine(
    'mysql+pymysql://root:Admin%40123@localhost/student_analytics'
)

df.to_sql(
    'students',
    con=engine,
    if_exists='replace',
    index=False
)

print("Data Imported Successfully")