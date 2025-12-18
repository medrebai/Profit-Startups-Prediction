# FastAPI Machine Learning API

This project is a FastAPI application that serves a machine learning model for making predictions based on input data. The API provides endpoints for users to interact with the model and retrieve predictions.

## Project Structure

```
fastapi-ml-api
├── src
│   ├── main.py               # Entry point for the FastAPI application
│   ├── api                   # Directory for API-related components
│   │   ├── __init__.py       # Marks the api directory as a package
│   │   └── routes.py         # Defines API routes for predictions
│   ├── core                  # Directory for core application components
│   │   ├── __init__.py       # Marks the core directory as a package
│   │   └── config.py         # Configuration settings for the application
│   ├── models                # Directory for model-related components
│   │   ├── __init__.py       # Marks the models directory as a package
│   │   └── predictor.py      # Logic for loading the model and making predictions
│   ├── schemas               # Directory for request and response schemas
│   │   ├── __init__.py       # Marks the schemas directory as a package
│   │   └── prediction.py      # Pydantic models for validation
│   └── services              # Directory for service-related components
│       ├── __init__.py       # Marks the services directory as a package
│       └── inference.py      # Inference logic for processing input and output
├── requirements.txt          # Lists project dependencies
├── pyproject.toml            # Project configuration file
└── README.md                 # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd fastapi-ml-api
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application:**
   ```bash
   uvicorn src.main:app --reload
   ```

## Usage

Once the application is running, you can access the API at `http://127.0.0.1:8000`. The API documentation is available at `http://127.0.0.1:8000/docs`.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.