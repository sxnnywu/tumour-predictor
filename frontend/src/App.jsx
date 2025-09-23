import { useState } from 'react'
import './App.css'
import Input from './Input.jsx'

function App() {
  const [predText, setPredText] = useState("Run a prediction to see results here.");
  const [features, setFeatures] = useState(Array(9).fill(1));

  // handle input change
  const handleChange = (index, value) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  }

  // handle predict button click
  const handlePredict = async () => {
    try {
      const response = await fetch('https://tumour-predictor.onrender.com/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ features: features.map(Number) })
      });
      const data = await response.json();
      setPredText(`The tumour is likely ${data.prediction === 2 ? 'benign' : 'malignant'}.`);
    } catch (error) {
      setPredText("Error: Could not fetch prediction,.");
      console.error("Error fetching prediction:", error);
    }
  }

  // handle reset button click
  const handleReset = () => {
    setFeatures(Array(9).fill(1));
    setPredText("Run a prediction to see results here.");
  }

  // handle randomize button click
  const handleRandomize = () => {
    const randomFeatures = Array(9).fill(0).map(() => Math.floor(Math.random() * 10) + 1);
    setFeatures(randomFeatures);
    setPredText("Run a prediction to see results here.");
  }

  return (
    <div className="App">
      <main>
        <h1>Early Breast Tumour Predictor</h1>
        <p className="description">Enter nine cytology features (1–10) from the Wisconsin Breast Cancer dataset to predict whether a tumour is likely benign or malignant. This is a demo and not a medical device.</p>

        <div className="form">
          <div className="input-container">
            {[
              "Clump Thickness",
              "Uniformity of Cell Size",
              "Uniformity of Cell Shape",
              "Marginal Adhesion",
              "Single Epithelial Cell Size",
              "Bare Nuclei",
              "Bland Chromatin",
              "Normal Nucleoli",
              "Mitoses"
            ].map((label, idx) => (
              <Input
                key={idx}
                label={label}
                value={features[idx]}
                onChange={(val) => handleChange(idx, val)}
              />
            ))}
          </div>

          <div className="buttons">
            <button className="predict" onClick={handlePredict}>Predict</button>
            <button className="reset" onClick={handleReset}>Reset</button>
            <button className="randomize" onClick={handleRandomize}>Randomize</button>
          </div>
        </div>

        <div className="prediction">
          <h2>Prediction</h2>
          <p>{predText}</p>
        </div>

        <div className="about">
          <h2>About the Features</h2>
          <ul>
            <li>Each feature ranges from 1 (low) to 10 (high).</li>
            <li>Higher values for Bare Nuclei, Uniformity, and Mitoses often correlate with malignancy.</li>
            <li>Use Randomize to try different scenarios quickly.</li>
          </ul>
        </div>
      </main>

      <footer>
        Created by Sunny Wu. Data from the <a href="https://archive.ics.uci.edu/ml/datasets/Breast+Cancer+Wisconsin+(Original)" target="_blank" rel="noopener noreferrer">UCI Machine Learning Repository</a>.
      </footer>

    </div>
  );
}

export default App;
