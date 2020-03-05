from flask import jsonify, Blueprint
from . import pathviewer
from . import dao
from . import settings
import numpy as np
from logging import getLogger

LOGGER = getLogger(__name__)

app = Blueprint("Main", __name__)


@app.route(
    settings.API_VERSION
    + "/pathway/image/<string:comparision_type>/<string:pathway_id>/<string:tumor_type>",
    methods=["GET"],
)
def pathway(comparision_type, pathway_id, tumor_type):
    pathviewer.call_pathviewer_server(
        comparision_type=comparision_type, pathway_id=pathway_id, tumor_type=tumor_type
    )
    return jsonify({"image generated": True})


@app.route(
    settings.API_VERSION + "/pathway/compare/<string:comparision_type>", methods=["GET"]
)
def pathway_compare(comparision_type):
    if comparision_type == "cc":
        return jsonify(dao.cc_per_tumor)
    elif comparision_type == "cn":
        return jsonify(dao.cn_per_tumor)
    else:
        return jsonify(dao.cs_per_tumor)


@app.route(
    settings.API_VERSION
    + "/pathway/info/<string:comparision_type>/<string:pathway_id>/<string:tumor>",
    methods=["GET"],
)
def pathway_info(comparision_type, pathway_id, tumor):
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
            "columns": __result.columns.tolist(),
            "series0_values": __result.iloc[:, 0].values.tolist(),
            "series1_values": __result.iloc[:, 1].values.tolist(),
        }
    )


@app.errorhandler
def handle_error(Exception):
    return jsonify("Internal Server Error")
