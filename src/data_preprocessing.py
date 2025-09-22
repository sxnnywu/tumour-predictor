# DATA PREPROCESSING MODULE

# imports
import pandas as pd
from sklearn.model_selection import train_test_split

# import dataset
def load_data(path = "data/breast_cancer.csv", test_size = 0.2, random_state = 1):
    
    dataset = pd.read_csv(path)
    
    # separate features and target variable
    X = dataset.iloc[:, 1:-1].values
    y = dataset.iloc[:, -1].values
    
    # split data into training and test sets
    return train_test_split(X, y, test_size=test_size, random_state=random_state)