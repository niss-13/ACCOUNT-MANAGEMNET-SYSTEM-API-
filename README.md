# Account Management System

A full-stack Account Management System built using **FastAPI, React, TypeScript, and PostgreSQL**. The application allows users to manage their accounts, perform financial transactions, view transaction history, and access role-based functionality.

## Live Demo

- **Frontend:** https://bank-manage-api.vercel.app
- **Backend API:** https://bank-manage-api.onrender.com
- **API Documentation:** https://bank-manage-api.onrender.com/docs

> Note: The backend is hosted on Render's free plan and may take a little time to respond after periods of inactivity.

## Features

### User Management
- User registration and login
- Secure password hashing
- JWT-based authentication
- View and update profile information
- Change password
- Role-based access control

### Account Management
- Automatic 12-digit account number generation
- View account balance and currency
- Deposit money
- Withdraw money
- Transfer money between accounts

### Transaction Management
- View transaction history
- Track deposits, withdrawals, and transfers
- View transaction details

### Admin Functionality
- View registered users
- View user account information and balances
- Deactivate user accounts
- Reactivate user accounts
- Restrict administrative functionality to authorized admins

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, HTML, CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Authentication | JWT |
| Password Security | Bcrypt |
| Database Migrations | Alembic |
| API Requests | Axios |
| Frontend Build Tool | Vite |
| Backend Hosting | Render |
| Frontend Hosting | Vercel |
| Database Hosting | Neon |
| Version Control | Git, GitHub |

## Project Architecture

The application follows a client-server architecture.

1. **Frontend:** React provides the user interface and sends HTTP requests using Axios.
2. **Backend:** FastAPI handles API requests, authentication, authorization, and business logic.
3. **Database:** PostgreSQL stores user, account, and transaction information.
4. **ORM:** SQLAlchemy handles communication between the backend and database.
5. **Authentication:** JWT tokens are used to authenticate users and protect restricted endpoints.

## Project Structure

```text
ACCOUNT-MANAGEMENT-SYSTEM/
│
├── app/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── auth.py
│   │
│   ├── routers/
│   │   ├── user.py
│   │   ├── account.py
│   │   └── admin.py
│   │
│   └── core/
│       └── config.py
│
├── alembic/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── requirements.txt
├── alembic.ini
├── .gitignore
└── README.md
```

*The structure above illustrates the main project areas; individual files may differ in your repository.*

## Backend Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ACCOUNT-MANAGEMENT-SYSTEM
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the backend root directory:

```env
DATABASE_URL=your_postgresql_connection_string
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

### 5. Run database migrations

```bash
alembic upgrade head
```

### 6. Start the backend server

```bash
python -m uvicorn app.main:app --reload
```

Backend runs locally at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
```

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

### 3. Start the development server

```bash
npm run dev
```

Frontend runs locally at:

```text
http://localhost:5173
```

## API Endpoints

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Authenticate user |
| GET | `/users/me` | Get current user |
| PUT | `/users/me` | Update user profile |
| PUT | `/users/change-password` | Change password |

### Account Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/accounts/me` | Get account details |
| GET | `/accounts/balance` | Get account balance |
| POST | `/accounts/deposit` | Deposit money |
| POST | `/accounts/withdraw` | Withdraw money |
| POST | `/accounts/transfer` | Transfer money |
| GET | `/accounts/transactions` | View transaction history |

### Admin Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/users` | View all users |
| PUT | `/admin/users/{user_id}/deactivate` | Deactivate a user |
| PUT | `/admin/users/{user_id}/reactivate` | Reactivate a user |

## Database

The application uses PostgreSQL with three primary tables:

- **Users:** Stores user information, password hashes, roles, and account status.
- **Accounts:** Stores account numbers, balances, and currencies.
- **Transactions:** Stores transaction records and related account information.

Alembic is used to manage database schema migrations.

## Security

- Passwords are hashed before being stored.
- JWT authentication protects user-specific endpoints.
- Role-based authorization restricts admin operations.
- Environment variables are used for sensitive configuration.
- CORS is configured to allow requests from the deployed frontend.

## Deployment

The application is deployed using:

- **Vercel:** React frontend
- **Render:** FastAPI backend
- **Neon:** PostgreSQL database

GitHub is connected to the hosting platforms to support deployments when code changes are pushed.

## Future Improvements

- Transaction filtering by date and transaction type
- Pagination for transaction history
- Improved error handling and validation
- Additional account management features

## Author

Developed as a full-stack project to practise backend development, REST API design, database management, authentication, and frontend-backend integration.