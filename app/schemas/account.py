from pydantic import BaseModel, ConfigDict
from datetime import datetime
from decimal import Decimal

# schema for account response


class AccountResponse(BaseModel):
    id: int
    user_id: int
    account_number: str
    balance: Decimal
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
