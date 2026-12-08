from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime
from decimal import Decimal

# schema for account response


class AccountResponse(BaseModel):
    id: int
    user_id: int
    account_number: str
    balance: Decimal
    currency: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class BalanceResponse(BaseModel):
    # Stores the account's current balance
    account_number: str
    balance: Decimal
    currency: str


class DepositRequest(BaseModel):
    amount: Decimal = Field(gt=0, max_digits=14, decimal_places=2)
