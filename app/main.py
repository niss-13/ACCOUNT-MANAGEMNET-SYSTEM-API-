from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from sqlalchemy import text


from app.database import get_db

app = FastAPI(
    title="Account Management System",
    description="A RESTAPI for managing users, account and transaction",
    version="1.0.0"
)


@app.get("/health/db")
def check_database(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))

    return {
        "message" "Postgresql connected successfully"
    }


@app.get("/")
def home():
    return {
        "message": "API is running"
    }
