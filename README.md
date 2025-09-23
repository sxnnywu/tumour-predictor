# Tumour Predictor

**Note:** This repository is not intended for outside contributions.  

## Project Overview

This is a full-stack tumour prediction application.  
- **Backend:** FastAPI serving a machine learning model (Logistic Regression)  
- **Frontend:** React (calls the backend API)  
- **Model:** `logistic_regression_model.pkl` (stored in `models/`)  

## Tech Stack

- **Python:** 3.13.x  
- **FastAPI:** 0.117.1  
- **Uvicorn:** 0.36.0  
- **NumPy, Pandas, scikit-learn, joblib** for model processing  
- **React** for the frontend  

## Local Setup

1. Clone the repository
2. Navigate to the backend folder and create a virtual environment
3. Install dependencies
4. Run the backend:
5. The API will be available at http://localhost:8000.
6. /ping endpoint: check if API is running
7. /predict endpoint: POST tumour features to get predictions
8. Run the frontend (from frontend/):

## Notes
This project is for personal use; contributions are not expected.
Ensure Python version 3.13.x to avoid compatibility issues.

pgsql
Copy code

I kept it self-contained, included the Python version, deployment notes, and explicitly stated no contributions are expected.  

If you want, I can also add a **quick troubleshooting section** for common err
