from sqlalchemy import (
    Column,
    Integer,
    String,
    Numeric,
    ForeignKey,
    DateTime,
    CheckConstraint,
)
from sqlalchemy.sql import func

from app.database import Base


class Account(Base):
    """Represents a user's bank account."""

    __tablename__ = "accounts"

    # Unique identifier for each account record
    id = Column(Integer, primary_key=True, index=True)

    # Links this account to its owner in the users table
    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True,
        nullable=False,
        index=True
    )

    # Unique bank account number
    account_number = Column(
        String(20),
        unique=True,
        nullable=False,
        index=True
    )

    # Current account balance, stored with two decimal places
    balance = Column(
        Numeric(14, 2),
        default=0.00,
        nullable=False
    )

    # Currency used by this account
    currency = Column(
        String(3),
        default="INR",
        nullable=False
    )

    # Timestamp automatically set when the account is created
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    # Automatically updated whenever the account record changes
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )

    # Prevent negative account balances at the database level
    __table_args__ = (
        CheckConstraint(
            "balance >= 0",
            name="check_account_balance_non_negative"
        ),
    )
