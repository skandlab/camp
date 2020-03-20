import os
from flask import Flask

from src import settings
from src import main

# for developemnt
# app = Flask(
#     __name__,
#     static_url_path=settings.API_NAME + "/static",
#     static_folder=os.path.join(os.path.dirname(os.path.abspath(__file__)), "static"),
# )
app = Flask(__name__)

app.register_blueprint(main.app)

if __name__ == "__main__":
    app.run(debug=True)
