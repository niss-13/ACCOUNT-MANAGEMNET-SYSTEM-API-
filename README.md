# Account Management System API

A RESTful Account Management System built using **Python, FastAPI, and PostgreSQL**. The application provides secure user authentication, account management, financial transactions, and role-based administrative controls.

## Features

### 1. User Authentication & Management
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Retrieve and update user profiles.
- Role-based access control (User and Admin).

### 2. Account Management
- Automatic account number generation.
- Account balance inquiry.
- Deposit money.
- Withdraw money.
- Transfer money between accounts.
- Account ownership validation.

### 3. Transaction Management
- Deposit transaction records.
- Withdrawal transaction records.
- Money transfer records.
- Transaction history.
- Transaction status and timestamps.

### 4. Admin Management
- View all registered users and their account balances.
- Deactivate user accounts.
- Reactivate user accounts.
- Restrict administrative operations to admins.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API framework |
| PostgreSQL | Relational database |
| SQLAlchemy | ORM |
| Alembic | Database migrations |
| Pydantic | Data validation |
| JWT | Authentication |
| bcrypt | Password hashing |
| Postman | API testing |

## Project Structure

```text
ACCOUNT-MANAGEMENT-SYSTEM-API/
│
├── app/
│   ├── models/
│   ├── schemas/
│   ├── routes/
│   ├── core/
│   ├── database.py
│   └── main.py
│
├── alembic/
├── tests/
├── Account_Management_System_API.postman_collection.json
├── .env
├── .env.example
├── .gitignore
├── alembic.ini
├── requirements.txt
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ACCOUNT-MANAGEMENT-SYSTEM-API
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root.

Configure the following variables:

```env
DATABASE_URL=your_postgresql_database_url
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Never commit your actual `.env` file or secret key.

### 5. Run database migrations

```bash
alembic upgrade head
```

### 6. Start the application

```bash
uvicorn app.main:app --reload
```

The API will be available at:

`http://127.0.0.1:8000`

## API Documentation

FastAPI provides interactive API documentation.

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## API Modules

| Module | Operations |
|---|---|
| Users | Registration, login, profile retrieval and updates |
| Accounts | Balance, deposit, withdrawal and transfer |
| Transactions | Transaction history |
| Admin | View users, deactivate and reactivate users |

## Authentication

The application uses JSON Web Tokens (JWT) to authenticate users.

Protected endpoints require a valid Bearer token.

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Administrative endpoints additionally require the authenticated user to have the admin role.

## API Testing

A Postman collection is included in the repository:

`Account_Management_System_API.postman_collection.json`

Import this collection into Postman to test the API endpoints.

The implemented workflows have been manually tested, including authentication, account operations, transaction history, and administrative access.

## Author

Developed as a backend development project using Python, FastAPI, and PostgreSQL.