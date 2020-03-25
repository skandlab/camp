from flask import jsonify, Blueprint
from . import pathviewer
from . import dao
from . import settings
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


@app.route(
    "/pathway/info/<string:comparision_type>/<string:pathway_id>/<string:tumor>",
    methods=["GET"],
)
def pathway_compare_info(comparision_type, pathway_id, tumor):
    __df = dao.df_info
    required_genes = np.intersect1d(
        dao.mapping_pathway_genes[pathway_id], __df.index.tolist()
    )

    # select required tumor type
    __df = __df.loc[__df.cancer_type.isin([tumor])]
    __result = __df.loc[
        required_genes, settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type]
    ]
    return jsonify(
        {
            "index": __result.index.tolist(),
            "data": [
                {
                    "name": __result.columns.tolist()[0],
                    "value": __result.iloc[:, 0].values.tolist(),
                },
                {
                    "name": __result.columns.tolist()[1],
                    "value": __result.iloc[:, 1].values.tolist(),
                },
            ],
        }
    )


@app.route(
    "/pathway/info/<string:pathway_id>/<string:tumor>", methods=["GET"],
)
def pathway_all_info(pathway_id, tumor):
    __df = dao.df_info
    required_genes = np.intersect1d(
        dao.mapping_pathway_genes[pathway_id], __df.index.tolist()
    )

    # select required tumor type
    __df = __df.loc[__df.cancer_type.isin([tumor])]
    __result = __df.loc[required_genes, ["cancer", "stroma", "normal", "ccle"]]
    return jsonify(
        {
            "index": __result.index.tolist(),
            "data": [
                {"name": "cancer", "value": __result.iloc[:, 0].values.tolist()},
                {"name": "stroma", "value": __result.iloc[:, 1].values.tolist()},
                {"name": "normal", "value": __result.iloc[:, 2].values.tolist()},
                {"name": "ccle", "value": __result.iloc[:, 3].values.tolist()},
            ],
        }
    )


@app.errorhandler
def handle_error(Exception):
    return jsonify("Internal Server Error")
