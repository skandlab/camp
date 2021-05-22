import pandas as pd

LIST_FILES = [
    (
        "source/downloaded/CS_ind.csv",
        "source/downloaded/pancancer_CS_all.csv",
        "source/CS_ind.csv",
    ),
    (
        "source/downloaded/CN_ind.csv",
        "source/downloaded/pancancer_CN_all.csv",
        "source/CN_ind.csv",
    ),
    (
        "source/downloaded/CC_ind.csv",
        "source/downloaded/pancancer_CC_all.csv",
        "source/CC_ind.csv",
    ),
]

INPUT_EXP_IND = "source/downloaded/exp_ind.csv"
INPUT_EXP_ALL1 = "source/downloaded/exp_all_cns.csv"
INPUT_EXP_ALL2 = "source/downloaded/exp_all_ccle.csv"

OUTFILE_EXP = "source/exp_cp.csv"

for input_file_ind, input_file_all, outfile in LIST_FILES:
    df = pd.read_csv(input_file_ind, usecols=["pathway", "NES", "cancer_type"])
    _df = pd.read_csv(input_file_all, usecols=["pathway", "NES"])
    _df["cancer_type"] = ["All"] * _df.shape[0]
    df.append(_df).round(3).to_csv(outfile, index=False)


df1 = pd.read_csv(INPUT_EXP_ALL1, index_col=0)
df1.columns = ["gene", "normal", "cancer", "stroma"]

df2 = pd.read_csv(INPUT_EXP_ALL2, index_col=0)

assert df1.shape[0] == df2.shape[0]

df1["ccle"] = df2["ccle.m"]
df1["cancer_type"] = ["All"] * df1.shape[0]

df = pd.read_csv(INPUT_EXP_IND)

df.append(df1, sort=False).round(3).to_csv(OUTFILE_EXP, index=False)
