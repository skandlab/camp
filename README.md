# Cancer Metabolic Pathway Viewer

[![Generic badge](https://img.shields.io/badge/Made%20with-React-blue)](https://shields.io/)
[![Generic badge](https://img.shields.io/badge/Made%20with-Flask-red)](https://shields.io/)

---

> An interactive platform to visualize and explore metabolic pathways involved in cancer. Built with a React frontend and Flask backend.

## 🧬 Overview

**Cancer Metabolic Pathway Viewer (CaMP)** is an interactive offline tool that allows researchers to explore and compare metabolic pathway activity in cancer. The application presents **log₂ fold change data** alongside curated pathway diagrams for easy visualization.

It supports:
- **Single-pathway exploration** in selected tumor types
- **Cross-pathway heatmap comparison** across conditions

---

### Authors

-   **Probhonjon Baruah** - [bigfoot31](https://github.com/bigfoot31)
-   **Tanmay Kulshrestha** - [tanmay2893](https://github.com/tanmay2893)

### Repo structure

-   client: frontend code written with React
-   server: backend code written with Flask
-   data_preprocess: data processing code
    -   scripts: files to generate images and json files
-   nginx: nginx web server to host frontend production code

### Deployment (Local only)

#### deployment is done through docker

-   nginx image: docker image that hosts frontend code
-   python image: docker image that host backend code

#### requirements

-   data: files that contain expression and fold-change data
-   images: folder that contains all images including homepage help-image

#### process

```bash
git clone https://github.com/bigfoot31/camp
cd camp
pip install server/requirments.txt
python server/run.py
cd client
npm install  (# Only required for the first time)
npm run start
```

### Screenshots

![Homepage 1](./screenshots/1.png)
![Homepage 2](./screenshots/2.png)
![Homepage 3](./screenshots/3.png)
![Homepage 4](./screenshots/4.png)
![Homepage 5](./screenshots/5.png)
![Homepage 6](./screenshots/6.png)
![Homepage 7](./screenshots/7.png)


#### additional info

-   download fonts from https://google-webfonts-helper.herokuapp.com/fonts/noto-sans-sc?subsets=latin


If you use CAMP in your work, please cite this paper: 
Neha Rohatgi, Umesh Ghoshdastider, et al. A pan-cancer metabolic atlas of the tumor microenvironment. Cell Reports 2022. (https://doi.org/10.1101/2020.10.16.342519)
