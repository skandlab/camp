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

BANNER_FILE_PATH = "data/banner.json"
DATA_EXPRESSION_PATH = "data/Expression_Model_All.csv"
DATA_MAPPING_PATHWAY_GENES = "data/mapping_pathway_genes.json"
DATA_MAPPING_GENE_PATHWAYS = "data/mapping_gene_pathways.json"
DATA_CC_PER_TUMOR = "data/cc_per_tumor.json"
DATA_CS_PER_TUMOR = "data/cs_per_tumor.json"
DATA_CN_PER_TUMOR = "data/cn_per_tumor.json"
DATA_MAP_COMPARISIONTYPE_COLUMNS = {
    "cc": ["cancer", "ccle"],
    "cn": ["cancer", "normal"],
    "cs": ["cancer", "stroma"],
}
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

API_VERSION = "/v1"
API_NAME = "/server"
