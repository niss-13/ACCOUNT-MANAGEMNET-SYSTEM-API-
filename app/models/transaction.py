from sqlalchemy import Column, Integer, String, Numeric, ForeignKey, DateTime, CheckConstraint
from sqlalchemy.sql import func

from app.database import Base


class Transaction(Base):
    __tablename__ = "transaction"

    id = Column(Integer, primary_key=True, index=True)

    sender_account_id = Column(
        Integer,
        ForeignKey("accounts.id"),
        nullable=True
    )

    receiver_account_id = Column(
        Integer,
        ForeignKey("accounts.id"),
        nullable=True
    )

    amount = Column(Numeric(12, 2), nullable=False)
    transaction_type = Column(String, nullable=False)
    status = Column(String, default="pending", nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    __table_args__ = (CheckConstraint(
        "amount > 0", name="check_positive_amount"),)
