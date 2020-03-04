import os
from flask import Flask

from src import settings
from src import main

if __name__ == "__main__":
    app = Flask(
        __name__,
        static_url_path="/static",
        static_folder=os.path.join(
            os.path.dirname(os.path.abspath(__file__)), settings.SYSTEM_STATIC_FOLDER
        ),
    )
    app.register_blueprint(main.app)
    app.run(debug=True)
