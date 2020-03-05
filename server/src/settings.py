PATHVIEWER_URL = "https://pathview.uncc.edu/api/analysis"
PATHVIEWER_PAYLOAD = {
    "version": "1.0.2",
    "species": "hsa",
    "gene_id": "ENTREZ",
    "limit_gene": 5,
    "node_sum": "median",
    "low_gene": "#2166AC",
    "mid_gene": "#F7F7F7",
    "high_gene": "#B2182B",
}

SYSTEM_STATIC_FOLDER = "static/"

DATA_EXPRESSION_PATH = "data/Expression_Model_All.csv"
DATA_MAPPING_PATHWAY_GENES = "data/mapping_pathway_genes.json"
DATA_CC_PER_TUMOR = "data/cc_per_tumor.json"
DATA_CS_PER_TUMOR = "data/cs_per_tumor.json"
DATA_CN_PER_TUMOR = "data/cn_per_tumor.json"
DATA_MAP_COMPARISIONTYPE_COLUMNS = {
    "cc": ["cancer", "ccle"],
    "cn": ["cancer", "normal"],
    "cs": ["cancer", "stroma"],
}

API_VERSION = "/v1"
API_NAME = "/server"
