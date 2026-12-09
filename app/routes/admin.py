from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Account
from app.schemas.user import UserResponse
from app.core.auth import get_current_admin

router = APIRouter(prefix="/admin", tags=["Admin"])

# Get all registered users with their account details (Admin only)


@router.get("/users", response_model=list[UserResponse])
def get_all_users(
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    # Fetch users along with their account details
    users = db.query(User, Account).outerjoin(
        Account, User.id == Account.user_id
    ).all()

    # Prepare the response for each user
    result = []

    for user, account in users:
        result.append({
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
            "role": user.role,
            "is_active": user.is_active,
            "created_at": user.created_at,
            "account_number": account.account_number if account else None,
            "balance": account.balance if account else None,
            "currency": account.currency if account else None
        })

    return result


@router.put("/users/{user_id}/deactivate")
def deactivate_user(
    user_id: int,
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    # find the user by id
    user = db.query(User).filter(User.id == user_id).first()

    # check the user exists
    if not user:
        raise HTTPException(
            status_code=404,
            detail="user not found"
        )

    # deaactivate the user
    user.is_active = False

    # save the changes
    db.commit()

    return {
        "message": "user account deactivated successfully"
    }

# Reactivate a user account (Admin only)


@router.put("/users/{user_id}/reactivate")
def reactivate_user(
    user_id: int,
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    # Find the user by ID
    user = db.query(User).filter(User.id == user_id).first()

    # check of the user exists
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    user.is_active = True
    db.commit()

    return {
        "message": "User account is reactivated successfully "
    }
