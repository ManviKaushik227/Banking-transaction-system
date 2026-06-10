# 🏦 Secure Banking Transaction System

A robust, secure, and production-ready **Banking Transaction System** backend built using **Node.js**, **Express.js**, **MongoDB**, and **JWT Authentication**.

This system implements a strict **Ledger-Based Accounting System** to ensure financial data integrity and consistency.

---

# 🚀 Features

## 🔐 Security & Authentication

- **User Authentication:** Secure registration and login functionality.
- **Password Hashing:** Enhanced security using `bcryptjs` for protecting user passwords.
- **JWT Authorization:** Secured endpoints with JSON Web Tokens (JWT) using custom auth middleware.
- **Session Management:** Secure logout mechanism.

## 💳 Account Management

- **Multi-Account Support:** Allows a single user to create and manage multiple bank accounts.
- **Ownership Validation:** Ensures users can only access or transact from accounts they own.

## 📊 Ledger-Based Accounting

- **Double-Entry Principles:** Every transaction is tracked through immutable ledger entries.
- **Dynamic Balance Calculation:** Account balances are computed safely by aggregating ledger records.
- **Data Integrity:** Uses MongoDB Transactions & Sessions to ensure ACID compliance.

## 💸 Financial Operations

- **Initial Funding:** Dedicated endpoint for simulating deposits or initial account funding.
- **Fund Transfers:** Secure money transfers between accounts with rollback support.
- **Transaction History:** Retrieve transaction logs for all accounts or a specific account.

## ✉️ Notifications

- **Email Alerts:** Automated transaction notifications using Nodemailer.

---

# 🛠️ Tech Stack

| Category | Technology |
|-----------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Email Service | Nodemailer |

---

# 📂 Project Structure

```text
src/
├── config/          # Database & environment configuration
├── controllers/     # Route controllers
├── middlewares/     # Authentication & validation middleware
├── models/          # Mongoose schemas
├── routes/          # API routes
└── services/        # Business logic & email services
```

---

# 🛣️ API Endpoints

## 🔑 Authentication

| Method | Endpoint | Description |
|----------|------------|-------------|
| POST | /register | Register a new user |
| POST | /login | Authenticate user and return JWT |
| POST | /logout | Logout current user |

---

## 💳 Accounts

| Method | Endpoint | Middleware |
|----------|------------|------------|
| POST | /create | authMiddleware |
| GET | /get-accounts | authMiddleware |
| GET | /account-balance/:accountId | authMiddleware |

---

## 💸 Transactions

| Method | Endpoint | Middleware |
|----------|------------|------------|
| POST | /create-transaction | authMiddleware |
| POST | /initiate-funds | authinitialMiddleware |
| GET | /history | authMiddleware |
| GET | /history/:accountId | authMiddleware |

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/ManviKaushik227/Banking-transaction-system.git

cd Banking-transaction-system
```

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_super_secure_jwt_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_app_password
```

> ⚠️ If using Gmail, use an App Password instead of your actual account password.

## 4️⃣ Start the Server

### Production

```bash
npm start
```

### Development

```bash
npm run dev
```


---

# 👤 Author

**Manvi Kaushik**

