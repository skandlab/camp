from flask import jsonify, Blueprint
from . import dao
from . import settings
from . import service
import json

from logging import getLogger

LOGGER = getLogger(__name__)

app = Blueprint(
    "Main", __name__, url_prefix="{}/{}".format(settings.API_NAME, settings.API_VERSION)
)


@app.route(
    "/browse/options", methods=["GET"],
)
def browse_options():
    """
    returns

    dictionary:
        - tumors: 
            - value
            - text
            - description: full form of tumor type
        - pathways:
            - value: kegg id
            - text: descriptive text
    """
    return jsonify(dao.data_tumor_abbr)


@app.route("/banner", methods=["GET"])
def banner():
    """
    returns

    - preformatted data to show in home page banner
    """
    with open(settings.BANNER_FILE_PATH, "r") as f:
        return jsonify(json.load(f))


@app.route("/foldchange/<string:comparision_type>", methods=["GET"])
def fold_change_per_comparision_type(comparision_type):
    try:
        return jsonify(dao.foldchange_per_tumortype[comparision_type])
    except KeyError:
        return jsonify("invalid comparision type", 400)


@app.route("/gene/pathway/all", methods=["GET"])
def map_gene_pathway():
    """
    returns

        {
            text: str, 
            value: str,
            pathwayIndexes: list of indexes of pathways
        }[],
    """
    return jsonify(dao.mapping_gene_pathways)


@app.route(
    "/exp/<string:pathway_id>/<string:tumor>/<string:comparision_type>",
    methods=["GET"],
)
def exp(pathway_id, tumor, comparision_type):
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

    return jsonify(
        service.calculate_exp_barplot_data(tumor, pathway_id, [comparision_type])
    )


@app.route(
    "/exp/<string:pathway_id>/<string:tumor>/all", methods=["GET"],
)
def exp_compare_type_all(pathway_id, tumor):
    return jsonify(
        service.calculate_exp_barplot_data(
            tumor, pathway_id, list(dao.mapping_comparisiontype_columnname.keys())
        )
    )
