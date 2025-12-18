from pathlib import Path
from sklearn.linear_model import LinearRegression
import numpy as np
import pandas as pd
import joblib

class Predictor:
    def __init__(self, model_path: str | Path = Path(__file__).resolve().parents[2] / "models" / "startup_reg.pkl"):
        self.model = joblib.load(model_path)

    def predict(self, input_data) -> np.ndarray:
        # accepts list/array/DataFrame
        if isinstance(input_data, pd.DataFrame):
            X = input_data
        elif isinstance(input_data, dict):
            X = pd.DataFrame([input_data])
        elif isinstance(input_data, (list, np.ndarray)):
            # Check if it's already a 2D structure
            if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], (list, tuple)):
                X = pd.DataFrame(input_data)
            else:
                X = pd.DataFrame([input_data])
        else:
            X = pd.DataFrame([input_data])
        return self.model.predict(X)