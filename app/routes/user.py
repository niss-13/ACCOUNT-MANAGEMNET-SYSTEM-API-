from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User, Account
from app.schemas.user import UserCreate, UserResponse, UserUpdate, ChangePassword
from app.core.auth import create_access_token, get_current_user
from app.core.security import hash_password, generate_account_number, verify_password
from fastapi.security import OAuth2PasswordRequestForm

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register_user(
    user_data: UserCreate,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="email already exists"
        )

    hashed_password = hash_password(user_data.password)

# new user object
    new_user = User(
        full_name=user_data.full_name,
        email=user_data.email,
        hashed_password=hashed_password,
        role="user"
    )

    db.add(new_user)
    db.flush()

    account_number = generate_account_number()

    new_account = Account(
        user_id=new_user.id,
        account_number=account_number,
        balance=0.00

    )

    db.add(new_account)
    db.commit()
    db.refresh(new_user)

    return new_user


@router.post("/login")
def login_user(
    user_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == user_data.username
    ).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if not verify_password(
        user_data.password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is inactive"
        )

    access_token = create_access_token(
        data={"sub": str(user.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


@router.get("/me", response_model=UserResponse)
def get_my_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user

# update the loggedin users profile


@router.put("/me", response_model=UserResponse)
def update_my_profile(
    user_data: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # get only fields provided by the user
    update_data = user_data.model_dump(exclude_unset=True)

    # check the user provided any fields
    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No fields provided for update"
        )

    # check for any null value
    if any(value is None for value in update_data.values()):
        raise HTTPException(status_code=400, detail="fields cannot be null")

    # check if email belongs to other user
    if "email" in update_data:
        existing_user = db.query(User).filter(
            User.email == update_data["email"],
            User.id != current_user.id
        ).first()

        if existing_user:
            raise HTTPException(status_code=409, detail="email already exists")

     # Update the provided fields
    for field, value in update_data.items():
        setattr(current_user, field, value)

    # Save changes to the database
    db.commit()
    db.refresh(current_user)

    return current_user

    # Update the provided fields
    for field, value in update_data.items():
        setattr(current_user, field, value)

    # Save changes to the database
    db.commit()
    db.refresh(current_user)

    return current_user


# Change the logged-in user's password

@router.put("/change-password")
def change_password(
    password_data: ChangePassword,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify the current password
    if not verify_password(
        password_data.current_password,
        current_user.hashed_password
    ):
        raise HTTPException(
            status_code=400,
            detail="Current password is incorrect"
        )

    # Hash the new password
    new_hashed_password = hash_password(password_data.new_password)

    # Update the password in the database
    current_user.hashed_password = new_hashed_password

    db.commit()

    return {"message": "Password updated successfully"}
