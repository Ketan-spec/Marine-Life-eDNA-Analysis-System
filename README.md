# Marine Life eDNA Analysis System (Marine Ecoscan AI)

An AI-powered bioinformatics system designed for analyzing environmental DNA (eDNA) from marine environments. It enables researchers to load genomic data (CSV/FASTQ), perform fast k-mer frequency vectorization, train supervised classification models (XGBoost, Logistic Regression, Ensembles), visualize 2D and 3D genomic spaces, compute biodiversity indices, and detect potential new species or genomic anomalies using unsupervised clustering.

---

## 🌟 Key Features

* **Desktop Dashboards**:
  * **2D PyQt6 Dashboard (`marine_app_2d.py`)**: A rich, modern dark-themed Qt application displaying the 2D genetic landscape (PCA), taxonomic distributions, classification heatmaps, ecological status statistics (Shannon Index, Richness), and a discovery table of low-confidence predictions (potential new species).
  * **Custom Sequence Identification Tab**: Allows users to paste an arbitrary DNA/RNA sequence and predict its species classification and anomaly status (Known vs. Unknown/Anomaly) on the spot.
  * **3D Visualizer (`marine_app.py`)**: Uses the **Rerun SDK** to project genomic profiles in an interactive 3D point-cloud space.
* **Highly Optimized Bioinformatics Pipeline**:
  * Fast C-accelerated k-mer extraction (using `CountVectorizer` under the hood).
  * Auto-downsampling support for responsive dashboard rendering on large datasets (e.g. SILVA database files).
  * PCA dimensionality reduction to map high-dimensional genomic feature vectors to 2D/3D spaces.
* **Supervised & Unsupervised Machine Learning**:
  * Classifiers: **XGBoost**, **Logistic Regression**, and **Ensemble** models.
  * Anomaly & New Species Discovery: Flagging genomic sequences that fall below confidence thresholds (e.g., probability < 0.6) and running unsupervised clustering (**HDBSCAN** / **DBSCAN**) on the PCA space.
* **FastAPI Backend (`api.py`)**:
  * REST API endpoints for single sequence prediction, remote model loading, and bulk CSV training.

---

## 🛠️ Tech Stack

* **GUI / Visualization**: PyQt6, Matplotlib, Seaborn, Rerun SDK
* **Machine Learning**: Scikit-learn, XGBoost, HDBSCAN
* **Bioinformatics**: Numpy, Pandas
* **API Development**: FastAPI, Uvicorn, Pydantic

---

## 🚀 Getting Started

### 1. Installation & Environment Setup

Clone this repository and navigate to the project directory:

```bash
git clone https://github.com/Ketan-spec/Marine-Life-eDNA-Analysis-System.git
cd Marine-Life-eDNA-Analysis-System
```

Create a Python virtual environment and activate it:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install the required dependencies:

```bash
pip install pyqt6 matplotlib seaborn numpy pandas scikit-learn xgboost rerun-sdk hdbscan fastapi uvicorn joblib
```

### 2. Running the Applications

#### Run the 2D PyQt6 Dashboard
To run the interactive desktop dashboard:
```bash
python marine_app_2d.py
```

#### Run the 3D Analyzer (Rerun integration)
To launch the 3D visualization:
```bash
python marine_app.py
```

#### Start the FastAPI Server
To launch the REST API backend:
```bash
python api.py
```
Once running, you can access the interactive API docs at `http://localhost:8000/docs`.

---

## 📁 Project Structure

* **`marine_app_2d.py`**: PyQt6 GUI for 2D analysis, decision landscapes, taxonomies, and anomaly views.
* **`marine_app.py`**: PyQt6 launcher for the 3D point-cloud environment visualized in Rerun.
* **`bio_controller.py`**: The core controller managing data parsing (CSV, FASTQ), k-mer normalization, ML training, PCA, and clustering.
* **`api.py`**: FastAPI server hosting inference and training endpoints.
* **`bio_pipeline.py`**: Underlying backup pipeline classes for k-mer extraction and model training.
* **`reference_taxonomy.csv`**: A small sample taxonomic sequence dataset.
