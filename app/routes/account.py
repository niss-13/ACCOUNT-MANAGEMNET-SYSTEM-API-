
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

# Database dependency
from app.database import get_db

# Database models
from app.models import User, Account, Transaction

# Request and response schemas
from app.schemas.account import (
    AccountResponse,
    BalanceResponse,
    DepositRequest
)

# JWT authentication dependency
from app.core.auth import get_current_user


# Create the router for account-related endpoints
router = APIRouter(
    prefix="/accounts",
    tags=["Accounts"]
)


# Retrieve the account of the currently logged-in user
@router.get("/me", response_model=AccountResponse)
def get_my_account(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Account not found"
        )

    return account


# Retrieve the current account balance
@router.get("/balance", response_model=BalanceResponse)
def get_account_balance(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Account not found"
        )

    return {
        "account_number": account.account_number,
        "balance": account.balance,
        "currency": account.currency
    }


# Deposit money into the logged-in user's account
@router.post("/deposit", response_model=AccountResponse)
def deposit_money(
    deposit_data: DepositRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Find the account belonging to the logged-in user
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Account not found"
        )

    try:
        # Increase the account balance
        account.balance += deposit_data.amount

        # Create a transaction history record
        new_transaction = Transaction(
            sender_account_id=None,
            receiver_account_id=account.id,
            amount=deposit_data.amount,
            transaction_type="deposit",
            status="completed"
        )

        # Add the transaction to the database session
        db.add(new_transaction)

        # Save both changes together
        db.commit()

        # Refresh the account with updated database values
        db.refresh(account)

        return account

    except Exception:
        # Undo changes if the database operation fails
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Deposit failed"
        )

# withdraw monry from the logged in user


@router.post("/withdraw", response_model=AccountResponse)
def withdraw_money(
    withdrawal_data: DepositRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Find the logged-in user's account
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Account not found"
        )

    # Check whether the account has enough balance
    if account.balance < withdrawal_data.amount:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Insufficient balance"
        )

    try:
        # Deduct the withdrawal amount
        account.balance -= withdrawal_data.amount

        # Create a withdrawal transaction record
        new_transaction = Transaction(
            sender_account_id=account.id,
            receiver_account_id=None,
            amount=withdrawal_data.amount,
            transaction_type="withdrawal",
            status="completed"
        )

        db.add(new_transaction)
        db.commit()
        db.refresh(account)

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Withdrawal failed"
        )

    return account
