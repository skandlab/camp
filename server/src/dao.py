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

with open(settings.DATA_FOLDCHANGE_PER_TUMORTYPE, "r") as f:
    foldchange_per_tumortype = json.load(f)

with open(settings.DATA_TUMOR_ABBR, "r") as f:
    data_tumor_abbr = json.load(f)

with open(settings.DATA_MAP_COMPARISIONTYPE_COLUMNNAME, "r") as f:
    mapping_comparisiontype_columnname = json.load(f)
