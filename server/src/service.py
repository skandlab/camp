# import numpy as np
from typing import List
import numpy as np
from . import dao


def df_to_dict__(df):
    list_genes = df.index.tolist()
    return [
        {"name": "cancer", "x": list_genes, "y": df["cancer"].values.tolist(),},
        {"name": "stroma", "x": list_genes, "y": df["stroma"].values.tolist(),},
        {"name": "normal", "x": list_genes, "y": df["normal"].values.tolist(),},
        {"name": "ccle", "x": list_genes, "y": df["ccle"].values.tolist(),},
    ]


def calculate_exp_barplot_data(
    tumor: str, pathway_id: str, list_comparision_type: List[str],
):
    df = dao.df_info

    # convert to uppercase for tumor, except if tumor == "all"
    # tumor = "All" if tumor == "all" else tumor.upper()

    # select required tumor type
    df = df.loc[df.cancer_type.isin([tumor])]

    # only select required genes
    df = df.loc[
        np.intersect1d(dao.mapping_pathway_genes[pathway_id], df.index),
        ["cancer", "stroma", "normal", "ccle"],
    ]

    result = []

    result.append(
        {
            "text": "alphabetically",
            "value": "alphabetically",
            "expValues": df_to_dict__(df),
        }
    )

    for comparision_type in list_comparision_type:
        columns = dao.mapping_comparisiontype_columnname[comparision_type]
        df["diff"] = df[columns[1]] - df[columns[0]]
        df.sort_values(by="diff", inplace=True)
        result.append(
            {
                "text": "fold_change {} v/s {}".format(columns[0], columns[1],),
                "value": "fold_change_{}".format(comparision_type),
                "expValues": df_to_dict__(df),
            }
        )

    return result
