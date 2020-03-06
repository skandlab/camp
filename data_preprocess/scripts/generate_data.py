import pandas as pd
import json
import numpy as np

df = pd.read_csv("genes_set_wise.csv", index_col=0).set_index("gs_name")
# load mapping data
mapper = pd.read_csv("id_mapping_db.csv", dtype={"kegg_id": str}).set_index("neha_id")

temp = {}
for neha_id, kegg_id in zip(mapper.index, mapper.kegg_id):
    temp[kegg_id] = df.loc[neha_id].gene.values.tolist()

with open("mapping_pathway_genes.json", "w") as f:
    json.dump(temp, f)


# cancer vs stroma
df_cs_per_tumor = pd.read_csv("fgseaRes_CS_ind.csv", usecols=["pathway", "NES", "cancer_type"]).pivot(index="pathway", columns="cancer_type", values=["NES"])
df_cs_per_tumor = df_cs_per_tumor.loc[mapper.loc[np.intersect1d(mapper.index, df_cs_per_tumor.index)].index]
df_cs_per_tumor.index = mapper.loc[df_cs_per_tumor.index].pathway
df_cs_per_tumor = {
    "index": df_cs_per_tumor.index.tolist(),
    "columns": [item[1] for item in df_cs_per_tumor.columns.tolist()],
    "values": np.round(df_cs_per_tumor.values, 3).tolist(),
    "kegg_id": mapper.kegg_id.values.tolist(),
}

with open("cs_per_tumor.json", "w") as f:
    json.dump(df_cs_per_tumor, f)



# cancer vs normal
df_cn_per_tumor = pd.read_csv("fgseaRes_CN_ind.csv", usecols=["pathway", "NES", "cancer_type"]).pivot(index="pathway", columns="cancer_type", values=["NES"])
df_cn_per_tumor = df_cn_per_tumor.loc[mapper.loc[np.intersect1d(mapper.index, df_cn_per_tumor.index)].index]
df_cn_per_tumor.index = mapper.loc[df_cn_per_tumor.index].pathway
df_cn_per_tumor = {
    "index": df_cn_per_tumor.index.tolist(),
    "columns": [item[1] for item in df_cn_per_tumor.columns.tolist()],
    "values": np.round(df_cn_per_tumor.values, 3).tolist(),
    "kegg_id": mapper.kegg_id.values.tolist(),
}

with open("cn_per_tumor.json", "w") as f:
    json.dump(df_cn_per_tumor, f)
