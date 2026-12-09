
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User, Account, Transaction
from app.schemas.account import AccountResponse, BalanceResponse, DepositRequest
from app.schemas.transaction import TransferRequest, TransferResponse, TransactionResponse
from app.core.auth import get_current_user


router = APIRouter(prefix="/accounts", tags=["Accounts"])


# Get the logged-in user's account
@router.get("/me", response_model=AccountResponse)
def get_my_account(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(status_code=404, detail="Account not found")

    return account


# Get account balance
@router.get("/balance", response_model=BalanceResponse)
def get_account_balance(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(status_code=404, detail="Account not found")

    return {
        "account_number": account.account_number,
        "balance": account.balance,
        "currency": account.currency
    }


# Deposit money
@router.post("/deposit", response_model=AccountResponse)
def deposit_money(
    deposit_data: DepositRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(status_code=404, detail="Account not found")

    try:
        account.balance += deposit_data.amount

        new_transaction = Transaction(
            sender_account_id=None,
            receiver_account_id=account.id,
            amount=deposit_data.amount,
            transaction_type="deposit",
            status="completed"
        )

        db.add(new_transaction)
        db.commit()
        db.refresh(account)

        return account

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Deposit failed"
        )


# Withdraw money
@router.post("/withdraw", response_model=AccountResponse)
def withdraw_money(
    withdrawal_data: DepositRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(status_code=404, detail="Account not found")

    if account.balance < withdrawal_data.amount:
        raise HTTPException(
            status_code=400,
            detail="Insufficient balance"
        )

    try:
        account.balance -= withdrawal_data.amount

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
            status_code=500,
            detail="Withdrawal failed"
        )

    return account


# Transfer money to another account
@router.post("/transfer", response_model=TransferResponse)
def transfer_money(
    transfer_data: TransferRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Find sender's account
    sender_account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not sender_account:
        raise HTTPException(
            status_code=404,
            detail="Sender account not found"
        )

    # Find receiver's account
    receiver_account = db.query(Account).filter(
        Account.account_number == transfer_data.receiver_account_number
    ).first()

    if not receiver_account:
        raise HTTPException(
            status_code=404,
            detail="Receiver account not found"
        )

    # Prevent transferring to the same account
    if sender_account.id == receiver_account.id:
        raise HTTPException(
            status_code=400,
            detail="Cannot transfer money to the same account"
        )

    # Check sender's balance
    if sender_account.balance < transfer_data.amount:
        raise HTTPException(
            status_code=400,
            detail="Insufficient balance"
        )

    try:
        # Update both account balances
        sender_account.balance -= transfer_data.amount
        receiver_account.balance += transfer_data.amount

        # Create transaction record
        new_transaction = Transaction(
            sender_account_id=sender_account.id,
            receiver_account_id=receiver_account.id,
            amount=transfer_data.amount,
            transaction_type="transfer",
            status="completed"
        )

        db.add(new_transaction)
        db.commit()

        db.refresh(sender_account)
        db.refresh(receiver_account)

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Transfer failed"
        )

    return {
        "message": "Money transferred successfully",
        "sender_account_number": sender_account.account_number,
        "receiver_account_number": receiver_account.account_number,
        "amount": transfer_data.amount,
        "sender_balance": sender_account.balance,
        "currency": sender_account.currency
    }


@router.get("/transactions", response_model=list[TransactionResponse])
def get_transaction_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    account = db.query(Account).filter(
        Account.user_id == current_user.id
    ).first()

    if not account:
        raise HTTPException(
            status_code=404,
            detail="Account not found"
        )

    # find all transactions

    transactions = db.query(Transaction).filter(
        (Transaction.sender_account_id == account.id) |
        (Transaction.receiver_account_id == account.id)
    ).order_by(Transaction.created_at.desc()).all()

    return transactions
