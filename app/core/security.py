import secrets
import bcrypt

# Hash the user's password using bcrypt


def hash_password(password: str) -> str:
    # Generate a random salt
    salt = bcrypt.gensalt()

    # Hash the password and return it as a string
    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        salt
    )

    return hashed_password.decode("utf-8")

# Verify the entered password against the stored hash


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(
        plain_password.encode("utf-8"),
        hashed_password.encode("utf-8")
    )

# Generate a unique 12-digit account number


def generate_account_number() -> str:
    return str(secrets.randbelow(10**12)).zfill(12)
