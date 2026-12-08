import secrets
from pwdlib import PasswordHash


# create the password hashing object
password_hash = PasswordHash.recommended()


def hash_password(password: str) -> str:
    return password_hash.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return password_hash.verify(plain_password, hashed_password)


def generate_account_number() -> str:
    return str(secrets.randbelow(10**12)).zfill(12)
