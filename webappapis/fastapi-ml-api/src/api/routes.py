from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..models.predictor import Predictor
from pathlib import Path

router = APIRouter()

# Load the trained models
model_path = Path(__file__).resolve().parents[2] / "models" / "startup_reg.pkl"
predictor = Predictor(model_path=str(model_path))

model_simple_path = Path(__file__).resolve().parents[2] / "models" / "startup_reg_simple.pkl"
predictor_simple = Predictor(model_path=str(model_simple_path))

class PredictionRequest(BaseModel):
    RnD_Spend: float
    Administration: float
    Marketing_Spend: float
    State_01: int
    State_02: int

class PredictionResponse(BaseModel):
    profit: float

@router.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    try:
        input_data = [[
            request.State_01,
            request.State_02,
            request.RnD_Spend,
            request.Administration,
            request.Marketing_Spend
        ]]
        prediction = predictor.predict(input_data)
        return PredictionResponse(profit=float(prediction[0]))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class SimplePredictionRequest(BaseModel):
    RnD_Spend: float

class SimplePredictionResponse(BaseModel):
    profit: float

@router.post("/predict-simple", response_model=SimplePredictionResponse)
async def predict_simple(request: SimplePredictionRequest):
    try:
        input_data = [[request.RnD_Spend]]
        prediction = predictor_simple.predict(input_data)
        return SimplePredictionResponse(profit=float(prediction[0]))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))