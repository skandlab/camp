from flask import jsonify, Blueprint
from . import pathviewer
from . import dao
from . import settings
import json
import numpy as np
from logging import getLogger

LOGGER = getLogger(__name__)

app = Blueprint(
    "Main", __name__, url_prefix="{}/{}".format(settings.API_NAME, settings.API_VERSION)
)


@app.route(
    "/metadata", methods=["GET"],
)
def metadata():
    return jsonify(
        {
            "tumors": [
                {
                    "value": tumor,
                    "text": tumor,
                    "description": settings.DATA_TUMOR_ABBR[tumor],
                }
                for tumor in dao.cc_per_tumor["columns"]
            ],
            "pathways": [
                {"value": kegg_id, "text": pathway}
                for pathway, kegg_id in zip(
                    dao.cc_per_tumor["index"], dao.cc_per_tumor["kegg_id"]
                )
            ],
        }
    )


@app.route("/banner", methods=["GET"])
def banner():
    with open(settings.BANNER_FILE_PATH, "r") as f:
        return jsonify(json.load(f))


@app.route(
    "/pathway/image/<string:comparision_type>/<string:pathway_id>/<string:tumor_type>",
    methods=["GET"],
)
def pathway_generate_image(comparision_type, pathway_id, tumor_type):
    pathviewer.call_pathviewer_server(
        comparision_type=comparision_type, pathway_id=pathway_id, tumor_type=tumor_type
    )
    return jsonify({"image generated": True})


@app.route("/pathway/compare/<string:comparision_type>", methods=["GET"])
def pathway_compare_heatmap(comparision_type):
    if comparision_type == "cc":
        return jsonify(dao.cc_per_tumor)
    elif comparision_type == "cn":
        return jsonify(dao.cn_per_tumor)
    else:
        return jsonify(dao.cs_per_tumor)


@app.route("/pathway/gene", methods=["GET"])
def pathway_compare_heatmap_gene():
    return jsonify(dao.mapping_gene_pathways)


@app.route(
    "/pathway/info/<string:comparision_type>/<string:pathway_id>/<string:tumor>",
    methods=["GET"],
)
def pathway_compare_info(comparision_type, pathway_id, tumor):
    """
    Return:
    {
        text: str, 
        value: str,
        data: 
        {
            name: str,
            x: List[str]
            y: List[float]
        }[]
    }[],

    the key in barplot should be same as value in dropdown
    """

    __df = dao.df_info

    # select required tumor type
    __df = __df.loc[__df.cancer_type.isin([tumor])]

    # only select required genes
    __df = __df.loc[
        np.intersect1d(dao.mapping_pathway_genes[pathway_id], __df.index.tolist()),
        settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type],
    ]

    __result = []
    __result.append(
        {
            "text": "alphabetically",
            "value": "alphabetically",
            "data": [
                {
                    "name": settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type][
                        0
                    ],
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 0].values.tolist(),
                },
                {
                    "name": settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type][
                        1
                    ],
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 1].values.tolist(),
                },
            ],
        }
    )

    __df["diff"] = (
        __df[settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type][1]]
        - __df[settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type][0]]
    )
    __df.sort_values(by="diff", inplace=True)
    __result.append(
        {
            "text": "fold change",
            "value": "fold_change",
            "data": [
                {
                    "name": settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type][
                        0
                    ],
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 0].values.tolist(),
                },
                {
                    "name": settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type][
                        1
                    ],
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 1].values.tolist(),
                },
            ],
        }
    )

    return jsonify(__result)


@app.route(
    "/pathway/info/<string:pathway_id>/<string:tumor>", methods=["GET"],
)
def pathway_all_info(pathway_id, tumor):
    __df = dao.df_info

    # select required tumor type
    __df = __df.loc[__df.cancer_type.isin([tumor])]

    # only select required genes
    __df = __df.loc[
        np.intersect1d(dao.mapping_pathway_genes[pathway_id], __df.index.tolist()),
        ["cancer", "stroma", "normal", "ccle"],
    ]

    __result = []
    __result.append(
        {
            "text": "alphabetically",
            "value": "alphabetically",
            "data": [
                {
                    "name": "cancer",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 0].values.tolist(),
                },
                {
                    "name": "stroma",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 1].values.tolist(),
                },
                {
                    "name": "normal",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 2].values.tolist(),
                },
                {
                    "name": "ccle",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 3].values.tolist(),
                },
            ],
        }
    )

    __df["diff"] = __df["stroma"] - __df["cancer"]
    __df.sort_values(by="diff", inplace=True)
    __result.append(
        {
            "text": "fold_change cancer v/s stroma",
            "value": "fold_change_cs",
            "data": [
                {
                    "name": "cancer",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 0].values.tolist(),
                },
                {
                    "name": "stroma",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 1].values.tolist(),
                },
                {
                    "name": "normal",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 2].values.tolist(),
                },
                {
                    "name": "ccle",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 3].values.tolist(),
                },
            ],
        }
    )

    __df["diff"] = __df["normal"] - __df["cancer"]
    __df.sort_values(by="diff", inplace=True)
    __result.append(
        {
            "text": "fold_change cancer v/s normal",
            "value": "fold_change_cn",
            "data": [
                {
                    "name": "cancer",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 0].values.tolist(),
                },
                {
                    "name": "stroma",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 1].values.tolist(),
                },
                {
                    "name": "normal",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 2].values.tolist(),
                },
                {
                    "name": "ccle",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 3].values.tolist(),
                },
            ],
        }
    )

    __df["diff"] = __df["ccle"] - __df["cancer"]
    __df.sort_values(by="diff", inplace=True)
    __result.append(
        {
            "text": "fold_change cancer v/s cell-line",
            "value": "fold_change_cc",
            "data": [
                {
                    "name": "cancer",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 0].values.tolist(),
                },
                {
                    "name": "stroma",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 1].values.tolist(),
                },
                {
                    "name": "normal",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 2].values.tolist(),
                },
                {
                    "name": "ccle",
                    "x": __df.index.tolist(),
                    "y": __df.iloc[:, 3].values.tolist(),
                },
            ],
        }
    )

    return jsonify(__result)


@app.errorhandler
def handle_error(Exception):
    return jsonify("Internal Server Error")
