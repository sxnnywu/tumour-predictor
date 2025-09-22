# TRAIN MODEL MODULE

# imports
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, accuracy_score
from sklearn.model_selection import cross_val_score
from data_preprocessing import load_data

# get preprocessed data
X_train, X_test, y_train, y_test = load_data()

# train model
classifier = LogisticRegression(random_state = 0)
classifier.fit(X_train, y_train)

# predictions
y_pred = classifier.predict(X_test)

# evaluation
cm = confusion_matrix(y_test, y_pred)
print("Confusion Matrix:\n", cm)
print("Accuracy:", accuracy_score(y_test, y_pred))

# k-fold cross validation
accuracies = cross_val_score(estimator = classifier, X = X_train, y = y_train, cv = 10)
print("Accuracy: {:.2f} %".format(accuracies.mean()*100))
print("Standard Deviation: {:.2f} %".format(accuracies.std()*100))

# save the model
import joblib
import os
os.makedirs('models', exist_ok=True)
joblib.dump(classifier, 'models/logistic_regression_model.pkl')
print("Model saved to 'models/logistic_regression_model.pkl'")