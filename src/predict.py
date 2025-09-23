# PREDICT MODULE

# imports
import joblib
import numpy as np

# load the trained model 
model = joblib.load('models/logistic_regression_model.pkl')

# function to make a prediction
def predict_tumor(features: list):
    """
    Predicts whether a tumor is malignant or benign.
    features: list of numeric values in the same order as training data
    """
    
    # convert to numpy array and reshape for a single sample
    features_array = np.array(features).reshape(1, -1)
    prediction = model.predict(features_array)[0]
    
    # map to human-readable labels
    label_map = {2: 'Benign', 4: 'Malignant'}
    return label_map.get(prediction, str(prediction))