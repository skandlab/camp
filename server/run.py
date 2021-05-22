import os
from flask import Flask, jsonify

# from src import settings
from src import main

from logging import getLogger

LOGGER = getLogger(__name__)

# for developemnt
# app = Flask(
#     __name__,
#     static_url_path=settings.API_STATIC,
#     static_folder=os.path.join(
#         os.path.dirname(os.path.abspath(__file__)), settings.API_STATIC_FOLDER
#     ),
# )
app = Flask(__name__)

app.register_blueprint(main.app)


@app.errorhandler(Exception)
def GenericExceptionHandler(error):
    LOGGER.error(error)
    return jsonify("Internal Server Error", 500)


@app.errorhandler(404)
def UrlNotFoundHandler(error):
    return jsonify("Url Not Found", 404)


if __name__ == "__main__":
    app.run(debug=True)
