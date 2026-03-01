from fastapi import FastAPI
from app.db.database import engine, Base
from app.models import user, note
from app.api.endpoints import auth, notes

# Create database tables (in production, use Alembic for migrations instead)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Notes SaaS API")

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(notes.router, prefix="/api/notes", tags=["notes"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Notes SaaS API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
