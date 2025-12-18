from fastapi import HTTPException
from pydantic import BaseModel
from typing import List
import numpy as np
from src.models.predictor import Predictor

# Define the input schema for the prediction
class PredictionInput(BaseModel):
    R&D_Spend: float
    Administration: float
    Marketing_Spend: float
    State_01: int
    State_02: int

# Define the output schema for the prediction
class PredictionOutput(BaseModel):
    predicted_profit: float

# Initialize the predictor
predictor = Predictor()

def make_prediction(input_data: PredictionInput) -> PredictionOutput:
    try:
        # Prepare the input data for the model
        input_array = np.array([[input_data.R&D_Spend, input_data.Administration,
                                  input_data.Marketing_Spend, input_data.State_01,
                                  input_data.State_02]])
        
        # Call the predictor to get the prediction
        predicted_profit = predictor.predict(input_array)
        
        return PredictionOutput(predicted_profit=predicted_profit[0])
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))