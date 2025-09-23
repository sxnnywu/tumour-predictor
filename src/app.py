# APP MODULE

# imports
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np

app = FastAPI()

# Add CORS middleware
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, "models", "logistic_regression_model.pkl")

print("BASE_DIR:", BASE_DIR)
print("MODEL PATH:", model_path)
print("Exists?", os.path.exists(model_path))

model = joblib.load(model_path)

class TumourFeatures(BaseModel):
    features: list[float]
    
@app.get("/ping")
def ping():
    return {"status": "API is running"}

@app.post("/predict")
def predict(data: TumourFeatures):
    input_data = np.array(data.features).reshape(1, -1)
    prediction = model.predict(input_data)[0]
    
    label = "Benign" if prediction == 2 else "Malignant"
    
    return {
        "prediction": int(prediction),
        "label": label
    }