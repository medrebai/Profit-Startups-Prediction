# Profit-Startups-Prediction

End-to-end mini project to train startup profit regressors on the 50_Startups dataset, expose them via FastAPI, and provide a small web UI for testing.

## What is here
- Notebook: `tpStartup.ipynb` for EDA, model selection, and training (full model and R&D-only simple model).
- API: FastAPI app in `webappapis/fastapi-ml-api/src` with two endpoints (`/predict`, `/predict-simple`) loading pre-trained models from `webappapis/fastapi-ml-api/models`.
- Frontend: Static HTML/JS in `webappapis/fastapi-ml-api/frontend` that calls both endpoints and toggles models.
- Data: `50_Startups.csv` (source dataset).
- Models: `startup_reg.pkl` (full feature model) and `startup_reg_simple.pkl` (R&D-only) in `webappapis/fastapi-ml-api/models`.

## Quickstart
1. Python 3.10+ recommended. From project root, go to the API folder:
   ```bash
   cd webappapis/fastapi-ml-api
   ```
2. (Optional) Create a virtual env, then install deps:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the API:
   ```bash
   uvicorn src.main:app --reload
   ```
   The API serves at `http://127.0.0.1:8000`.
4. Open the frontend:
   - Open `webappapis/fastapi-ml-api/frontend/index.html` in a browser, **or** serve it with any static server.
   - Use the model toggle to switch between the full model and the R&D-only model; submit the form to get a predicted profit.

## API endpoints
- `POST /predict` (full model)
  ```json
  {
    "state": "California | Florida | New York",
    "rnd_spend": 130000,
    "administration": 140000,
    "marketing": 300000
  }
  ```
- `POST /predict-simple` (R&D-only model)
  ```json
  {
    "rnd_spend": 130000
  }
  ```
Both return `{"prediction": <float>}`.

## Project structure (key parts)
```
.
├─ 50_Startups.csv
├─ tpStartup.ipynb
└─ webappapis/fastapi-ml-api
   ├─ frontend/
   ├─ models/
   ├─ requirements.txt
   ├─ src/
   │  ├─ main.py
   │  └─ api/routes.py
   └─ README.md
```

## Notes
- The notebook saves models to `webappapis/fastapi-ml-api/models`. Re-run cells there to retrain as needed.
- CORS is enabled in the API for local frontend access.
- Models are small; they are committed for convenience.
