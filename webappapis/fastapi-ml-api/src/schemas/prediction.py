from pydantic import BaseModel

class PredictionRequest(BaseModel):
    R&D_Spend: float
    Administration: float
    Marketing_Spend: float
    State_01: int
    State_02: int

class PredictionResponse(BaseModel):
    predicted_profit: float