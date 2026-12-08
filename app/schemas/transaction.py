
from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime
from decimal import Decimal


# Schema for creating a transaction
class TransactionCreate(BaseModel):
    sender_account_id: int | None = None
    receiver_account_id: int | None = None
    amount: Decimal = Field(gt=0)


# Schema for returning transaction details
class TransactionResponse(BaseModel):
    id: int
    sender_account_id: int | None
    receiver_account_id: int | None
    amount: Decimal
    transaction_type: str
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
