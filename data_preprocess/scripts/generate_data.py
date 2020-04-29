import pandas as pd
import json
import numpy as np

INPUT_FILE_GENESET = "source/genes_set_wise.csv"
INPUT_FILE_MAPPING_ID = "source/id_mapping_db.csv"
INPUT_CS = "source/CS_ind.csv"
INPUT_CN = "source/CN_ind.csv"
INPUT_CC = "source/CC_ind.csv"

OUTPUT_MAPPING_PATHWAY_GENES = "output/mapping_pathway_genes.json"
OUTPUT_MAPPING_GENE_PATHWAY = "output/mapping_gene_pathways.json"
OUTPUT_CS = "output/cs_per_tumor.json"
OUTPUT_CN = "output/cn_per_tumor.json"
OUTPUT_CC = "output/cc_per_tumor.json"
OUTFILE_DATA_TUMOR_ABBR = "output/tumor_abbr.json"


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

df = pd.read_csv(INPUT_FILE_GENESET, index_col=0).set_index("gs_name")
mapper = pd.read_csv(INPUT_FILE_MAPPING_ID, dtype={"kegg_id": str}).set_index("neha_id")


def func(input_path, output_path):
    df = pd.read_csv(input_path, usecols=["pathway", "NES", "cancer_type"]).pivot(
        index="pathway", columns="cancer_type", values=["NES"]
    )

    df = df.loc[mapper.loc[np.intersect1d(mapper.index, df.index)].index]
    df.index = mapper.loc[df.index].pathway
    df = df.sort_values(by="pathway")

    if df.isnull().any().any():
        raise Exception("Nulls in {}".format(input_path))

    abbr = [DATA_TUMOR_ABBR[item[1]] for item in df.columns.tolist()]
    df = {
        "index": df.index.tolist(),
        "columns": [item[1] for item in df.columns.tolist()],
        "values": np.round(df.values, 3).tolist(),
        "kegg_id": mapper.kegg_id.values.tolist(),
        "abbr": [abbr for _ in range(len(mapper.kegg_id.values.tolist()))],
    }

    with open(output_path, "w") as f:
        json.dump(df, f)


for _in, _out in zip([INPUT_CS, INPUT_CN, INPUT_CC], [OUTPUT_CS, OUTPUT_CN, OUTPUT_CC]):
    try:
        func(_in, _out)
    except Exception as error:
        print(error)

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
            "data": [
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
            "tumors": [
                {"value": tumor, "text": tumor, "description": DATA_TUMOR_ABBR[tumor]}
                for tumor in DATA_TUMOR_ABBR.keys()
            ],
            "pathways": [
                {"value": kegg_id, "text": pathway}
                for pathway, kegg_id in zip(
                    mapper.pathway.values.tolist(), mapper.kegg_id.values.tolist()
                )
            ],
        },
        f,
    )

