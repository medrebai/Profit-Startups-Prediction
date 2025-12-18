from pydantic import BaseSettings

class Settings(BaseSettings):
    model_path: str = "path/to/your/model"  # Update with the actual model path
    api_version: str = "v1"
    debug: bool = True

    class Config:
        env_file = ".env"

settings = Settings()