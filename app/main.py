from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text

# Import the database session dependency
from app.database import get_db

# Import routers for different API modules
from app.routes import user, account, admin

# Create the main FastAPI application
app = FastAPI(
    title="Account Management System API",
    description="A REST API for managing users, accounts and transactions",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://bank-manage-api.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Register the User and Account routers
# This makes their endpoints available in the main application
app.include_router(user.router)
app.include_router(account.router)
app.include_router(admin.router)

# Database health-check endpoint


@app.get("/health/db")
def check_database(db: Session = Depends(get_db)):
    # Execute a simple query to verify database connectivity
    db.execute(text("SELECT 1"))
    return {
        "message": "PostgreSQL connected successfully"
    }

# Root endpoint to check whether the API is runnin


@app.get("/")
def home():
    return {
        "message": "Account Management System API is running"
    }
