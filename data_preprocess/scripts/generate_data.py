import pandas as pd
import json
import numpy as np


DATA_TUMOR_ABBR = {
    "BLCA": "Bladder Urothelial Carcinoma",
    "BRCA": "Breast invasive carcinoma",
    "CESC": "Cervical squamous cell carcinoma and endocervical adenocarcinoma",
    "CRC": "Colorectal carcinoma",
    "ESCA": "Esophageal carcinoma",
    "GBM": "Glioblastoma multiforme",
    "HNSC": "Head and Neck squamous cell carcinoma",
    "KIRC": "Kidney renal clear cell carcinoma",
    "KIRP": "Kidney renal papillary cell carcinoma",
    "LGG": "Brain Lower Grade Glioma",
    "LIHC": "Liver hepatocellular carcinoma",
    "LUAD": "Lung adenocarcinoma",
    "LUSC": "Lung squamous cell carcinoma",
    "OV": "Ovarian serous cystadenocarcinoma",
    "PAAD": "	Pancreatic adenocarcinoma",
    "PRAD": "Pancreatic adenocarcinoma",
    "SKCM": "Skin Cutaneous Melanoma",
    "STAD": "Stomach adenocarcinoma",
    "THCA": "Thyroid carcinoma",
    "UCEC": "Uterine Corpus Endometrial Carcinoma",
}

df = pd.read_csv("source/genes_set_wise.csv", index_col=0).set_index("gs_name")
# load mapping data
mapper = pd.read_csv("source/id_mapping_db.csv", dtype={"kegg_id": str}).set_index(
    "neha_id"
)

temp = {}
for neha_id, kegg_id in zip(mapper.index, mapper.kegg_id):
    temp[kegg_id] = df.loc[neha_id].gene.values.tolist()

with open("output/mapping_pathway_genes.json", "w") as f:
    json.dump(temp, f)


# cancer vs stroma
df_cs_per_tumor = pd.read_csv(
    "source/fgseaRes_CS_ind.csv", usecols=["pathway", "NES", "cancer_type"]
).pivot(index="pathway", columns="cancer_type", values=["NES"])
df_cs_per_tumor = df_cs_per_tumor.loc[
    mapper.loc[np.intersect1d(mapper.index, df_cs_per_tumor.index)].index
]
df_cs_per_tumor.index = mapper.loc[df_cs_per_tumor.index].pathway
df_cs_per_tumor = df_cs_per_tumor.sort_values(by="pathway")
df_cs_per_tumor = {
    "index": df_cs_per_tumor.index.tolist(),
    "columns": [item[1] for item in df_cs_per_tumor.columns.tolist()],
    "values": np.round(df_cs_per_tumor.values, 3).tolist(),
    "kegg_id": mapper.kegg_id.values.tolist(),
    "abbr": [
        list(DATA_TUMOR_ABBR.values())
        for _ in range(len(mapper.kegg_id.values.tolist()))
    ],
}

with open("output/cs_per_tumor.json", "w") as f:
    json.dump(df_cs_per_tumor, f)


# cancer vs normal
df_cn_per_tumor = pd.read_csv(
    "source/fgseaRes_CN_ind.csv", usecols=["pathway", "NES", "cancer_type"]
).pivot(index="pathway", columns="cancer_type", values=["NES"])
df_cn_per_tumor = df_cn_per_tumor.loc[
    mapper.loc[np.intersect1d(mapper.index, df_cn_per_tumor.index)].index
]
df_cn_per_tumor.index = mapper.loc[df_cn_per_tumor.index].pathway
df_cn_per_tumor = df_cn_per_tumor.sort_values(by="pathway")
df_cn_per_tumor = {
    "index": df_cn_per_tumor.index.tolist(),
    "columns": [item[1] for item in df_cn_per_tumor.columns.tolist()],
    "values": np.round(df_cn_per_tumor.values, 3).tolist(),
    "kegg_id": mapper.kegg_id.values.tolist(),
    "abbr": [
        list(DATA_TUMOR_ABBR.values())
        for _ in range(len(mapper.kegg_id.values.tolist()))
    ],
}

with open("output/cn_per_tumor.json", "w") as f:
    json.dump(df_cn_per_tumor, f)


# cancer vs ccle
df_cc_per_tumor = pd.read_csv(
    "source/CC_ind.csv", usecols=["pathway", "NES", "cancer_type"]
).pivot(index="pathway", columns="cancer_type", values=["NES"])
df_cc_per_tumor = df_cc_per_tumor.loc[
    mapper.loc[np.intersect1d(mapper.index, df_cc_per_tumor.index)].index
]
df_cc_per_tumor.index = mapper.loc[df_cc_per_tumor.index].pathway
df_cc_per_tumor = df_cc_per_tumor.sort_values(by="pathway")
df_cc_per_tumor = {
    "index": df_cc_per_tumor.index.tolist(),
    "columns": [item[1] for item in df_cc_per_tumor.columns.tolist()],
    "values": np.round(df_cc_per_tumor.values, 3).tolist(),
    "kegg_id": mapper.kegg_id.values.tolist(),
    "abbr": [
        list(DATA_TUMOR_ABBR.values())
        for _ in range(len(mapper.kegg_id.values.tolist()))
    ],
}

with open("output/cc_per_tumor.json", "w") as f:
    json.dump(df_cc_per_tumor, f)


mapping_gene_pathways = {}
for pathway, genes in temp.items():
    for gene in genes:
        if gene not in mapping_gene_pathways.keys():
            mapping_gene_pathways[gene] = []
        mapping_gene_pathways[gene].append(pathway)

options = []
for gene, pathways in mapping_gene_pathways.items():
    options.append(
        {
            "text": gene,
            "value": gene,
            "data": [
                index
                for index, value in enumerate(mapper.kegg_id.values.tolist())
                if value in pathways
            ],
        }
    )
with open("output/mapping_gene_pathways.json", "w") as f:
    json.dump(options, f)
