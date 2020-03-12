import requests
import zipfile
import io
import os
from PIL import Image
from logging import getLogger

from . import dao
from . import settings

LOGGER = getLogger(__name__)


def call_pathviewer_server(
    comparision_type: str, pathway_id: str, tumor_type: str
) -> str:
    __suffix = "{}_{}".format(comparision_type, tumor_type)
    __file_name__ = (
        settings.SYSTEM_STATIC_FOLDER
        + os.path.sep
        + "hsa{}.{}.png".format(pathway_id, __suffix)
    )

    # check if image already exists
    if os.path.exists(__file_name__) and os.path.isfile(__file_name__):
        return

    # select tumor type and calculate difference
    __df = dao.df_info.loc[dao.df_info.cancer_type.isin([tumor_type])][
        ["entrezgene", *settings.DATA_MAP_COMPARISIONTYPE_COLUMNS[comparision_type]]
    ]
    __df["diff"] = __df.iloc[:, -2] - __df.iloc[:, -1]
    response_analysis = requests.post(
        settings.PATHVIEWER_URL,
        files={
            "gene_data": io.StringIO(
                __df[["entrezgene", "diff"]].to_csv(index=False, sep="\t")
            )
        },
        data={
            "pathway_id": pathway_id,
            "suffix": __suffix,
            **settings.PATHVIEWER_PAYLOAD,
        },
        allow_redirects=True,
        verify=True,
    )

    if response_analysis.status_code == 200:
        # download the results
        response_results = requests.get(
            response_analysis.json()["download link"], stream=False
        )

        # extract the zip file of the result
        # since the data is in stream, we convert it to bytes
        with zipfile.ZipFile(io.BytesIO(response_results.content), "r") as myzip:
            # extract only the png image file
            # and return its content
            for name in myzip.namelist():
                if name.endswith(".png"):
                    myzip.extract(
                        name, settings.SYSTEM_STATIC_FOLDER,
                    )
                    __crop_image__(os.path.join(settings.SYSTEM_STATIC_FOLDER, name))
    else:
        raise Exception("pathviewer request error")


def __crop_image__(image_path: str):
    image_obj = Image.open(image_path)
    image_obj.crop((5, 5, image_obj.width - 5, image_obj.height - 5)).save(image_path)

