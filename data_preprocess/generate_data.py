import pandas as pd
import json
import numpy as np
import shutil

INPUT_FILE_GENESET = "source/genes_set_wise.csv"
INPUT_FILE_MAPPING_ID = "source/id_mapping_db.csv"
INPUT_COMPARISION_TYPE = {
    "cs": "source/CS_ind.csv",
    "cn": "source/CN_ind.csv",
    "cc": "source/CC_ind.csv",
}
INPUT_EXP = "source/exp.csv"

OUTPUT_MAPPING_PATHWAY_GENES = "data/mapping_pathway_genes.json"
OUTPUT_MAPPING_GENE_PATHWAY = "data/mapping_gene_pathways.json"
OUTPUT_COMPARISION_TYPE = "data/fold_change_per_tumortype.json"
OUTFILE_DATA_TUMOR_ABBR = "data/tumor_abbr.json"
OUTFILE_DATA_MAP_COMPARISIONTYPE_COLUMNNAME = (
    "data/mapping_comparisiontype_columnname.json"
)
OUTFILE_EXP = "data/exp.csv"
OUTFILE_BANNER = "data/banner.json"


DATA_TUMOR_ABBR = {
    "All": "",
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
    "PAAD": "Pancreatic adenocarcinoma",
    "PRAD": "Pancreatic adenocarcinoma",
    "SKCM": "Skin Cutaneous Melanoma",
    "STAD": "Stomach adenocarcinoma",
    "THCA": "Thyroid carcinoma",
    "UCEC": "Uterine Corpus Endometrial Carcinoma",
}

DATA_MAP_COMPARISIONTYPE_COLUMNNAME = {
    "cc": ["cancer", "ccle"],
    "cn": ["cancer", "normal"],
    "cs": ["cancer", "stroma"],
}

df = pd.read_csv(INPUT_FILE_GENESET, index_col=0).set_index("gs_name")
mapper = pd.read_csv(INPUT_FILE_MAPPING_ID, dtype={"kegg_id": str}).set_index("neha_id")


def func(input_path):
    df = pd.read_csv(input_path, usecols=["pathway", "NES", "cancer_type"]).pivot(
        index="pathway", columns="cancer_type", values=["NES"]
    )

    df = df.loc[mapper.loc[np.intersect1d(mapper.index, df.index)].index]
    df.index = mapper.loc[df.index].pathway
    df = df.sort_values(by="pathway")

    if df.isnull().any().any():
        raise Exception("Nulls in {}".format(input_path))

    abbr = [DATA_TUMOR_ABBR[item[1]] for item in df.columns.tolist()]
    return {
        "pathways": df.index.tolist(),
        "tumorTypes": [item[1] for item in df.columns.tolist()],
        "foldChangeValues": np.round(df.values, 3).tolist(),
        "keggIds": mapper.kegg_id.values.tolist(),
        "tumorTypesAbbr": [abbr for _ in range(len(mapper.kegg_id.values.tolist()))],
    }


dic = {}
for comparision_type, _input_file in INPUT_COMPARISION_TYPE.items():
    try:
        dic.update({comparision_type: func(_input_file)})
    except Exception as error:
        print(error)
with open(OUTPUT_COMPARISION_TYPE, "w") as f:
    json.dump(dic, f)


##################################
# pathway --> genes mapper
##################################
temp = {
    kegg_id: df.loc[neha_id].gene.values.tolist()
    for neha_id, kegg_id in zip(mapper.index, mapper.kegg_id)
}
with open(OUTPUT_MAPPING_PATHWAY_GENES, "w") as f:
    json.dump(temp, f)

##################################
# react dropdown options structure
##################################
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
            "pathwayIndexes": [
                index
                for index, value in enumerate(mapper.kegg_id.values.tolist())
                if value in pathways
            ],
        }
    )
with open(OUTPUT_MAPPING_GENE_PATHWAY, "w") as f:
    json.dump(options, f)


with open(OUTFILE_DATA_TUMOR_ABBR, "w") as f:
    json.dump(
        {
            "tumorOptions": [
                {"value": tumor, "text": tumor, "description": DATA_TUMOR_ABBR[tumor],}
                for tumor in DATA_TUMOR_ABBR.keys()
            ],
            "pathwayOptions": [
                {"value": kegg_id, "text": pathway}
                for pathway, kegg_id in zip(
                    mapper.pathway.values.tolist(), mapper.kegg_id.values.tolist()
                )
            ],
        },
        f,
    )

with open(OUTFILE_DATA_MAP_COMPARISIONTYPE_COLUMNNAME, "w") as f:
    json.dump(
        DATA_MAP_COMPARISIONTYPE_COLUMNNAME, f,
    )

with open(OUTFILE_BANNER, "w") as f:
    json.dump(
        {
            "render": False,
            "props": {
                "warning": True,
                "header": "Down for maintenance",
                "content": "The website will be down for maintainance on 24th April, 2020 between 2pm and 4pm Singapore   +++time.",
            },
        },
        f,
    )


shutil.copyfile(INPUT_EXP, OUTFILE_EXP)
