from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Notes SaaS API"
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/notes_db"
    SECRET_KEY: str = "your-super-secret-key-for-jwt-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    class Config:
        env_file = ".env"

settings = Settings()
