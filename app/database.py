from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

from app.core.config import settings

# create database engine
engine = create_engine(settings.DATABASE_URL)

# create database session
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)

# Base class for all database models


class Base(DeclarativeBase):
    pass

# database session dependency


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
