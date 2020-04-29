import json
import pandas as pd

from . import settings


df_info = pd.read_csv(
    settings.DATA_EXPRESSION_PATH,
    index_col=0,
    usecols=["gene", "cancer_type", "stroma", "cancer", "normal", "ccle"],
)

with open(settings.DATA_MAPPING_PATHWAY_GENES, "r") as f:
    mapping_pathway_genes = json.load(f)

with open(settings.DATA_MAPPING_GENE_PATHWAYS, "r") as f:
    mapping_gene_pathways = json.load(f)

with open(settings.DATA_CC_PER_TUMOR, "r") as f:
    cc_per_tumor = json.load(f)

with open(settings.DATA_CS_PER_TUMOR, "r") as f:
    cs_per_tumor = json.load(f)

with open(settings.DATA_CN_PER_TUMOR, "r") as f:
    cn_per_tumor = json.load(f)

with open(settings.DATA_TUMOR_ABBR, "r") as f:
    data_tumor_abbr = json.load(f)
