import pandas as pd
import requests
import io

INPUT_FILE_GENESET = "source/genes_set_wise.csv"
OUTPUT_FILE_MAPPING_ID = "source/id_mapping_db_copy.csv"

### get required pathways for the web app
replace_dict = {
    "parkinsons disease": "parkinson disease",
    "alzheimers disease": "alzheimer disease",
    "long term depression": "longterm depression",
    "huntingtons disease": "huntington disease",
    "glycosaminoglycan biosynthesis chondroitin sulfate": "glycosaminoglycan biosynthesis chondroitin sulfate dermatan sulfate",
    "glycosaminoglycan biosynthesis heparan sulfate": "glycosaminoglycan biosynthesis heparan sulfate heparin",
    "glycosylphosphatidylinositol gpi anchor biosynthesis": "glycosylphosphatidylinositol gpianchor biosynthesis",
    "progesterone mediated oocyte maturation": "progesteronemediated oocyte maturation",
    "beta alanine metabolism": "betaalanine metabolism",
    "aldosterone regulated sodium reabsorption": "aldosteroneregulated sodium reabsorption",
    "alpha linolenic acid metabolism": "alphalinolenic acid metabolism",
    "fc gamma r mediated phagocytosis": "fc gamma rmediated phagocytosis",
    "o glycan biosynthesis": "other types of oglycan biosynthesis",
}

df = pd.read_csv(INPUT_FILE_GENESET, index_col=0)
required_pathways = (
    df.gs_name.str.split("KEGG_", expand=True)
    .iloc[:, 1]
    .str.lower()
    .str.replace("_", " ")
    .unique()
)
for index, name in enumerate(required_pathways):
    if name in replace_dict.keys():
        required_pathways[index] = replace_dict[name]


### get mapper from pathway name to kegg id
response = requests.get("http://rest.kegg.jp/list/pathway/hsa")
temp = pd.read_csv(io.StringIO(response.text), sep="\t", header=None)


# map pathway to kegg id
kegg_mapper = pd.DataFrame(
    temp.iloc[:, 0].str.split(":hsa", expand=True).iloc[:, 1].str.strip()
)
kegg_mapper.columns = ["kegg_id"]
kegg_mapper["pathway"] = (
    temp.iloc[:, 1]
    .str.split("- H", expand=True)
    .iloc[:, 0]
    .str.lower()
    .str.strip()
    .str.replace("/|-|,|\(|\)", "")
    .str.replace("\s+", " ")
)
kegg_mapper.set_index("pathway", inplace=True)


### keep required pathways
kegg_mapper = kegg_mapper.loc[required_pathways]
kegg_mapper["neha_id"] = df.gs_name.unique()
kegg_mapper = kegg_mapper.loc[kegg_mapper.kegg_id.astype("int") < 2000]

# remove this pathway as error is thrown while generating image
kegg_mapper = kegg_mapper.loc[~kegg_mapper.kegg_id.isin(["00514"])]

kegg_mapper = kegg_mapper.sort_values(by="pathway")

kegg_mapper.to_csv(OUTPUT_FILE_MAPPING_ID, index=True)
