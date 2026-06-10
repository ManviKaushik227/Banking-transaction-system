# Banking Transaction System

A secure banking transaction system built using Node.js, Express.js, MongoDB, and JWT Authentication.

## Features

* User Registration & Login
* JWT Authentication & Authorization
* Multiple Accounts per User
* Account Ownership Validation
* Ledger-Based Accounting System
* Balance Calculation using Ledger Entries
* Fund Transfer Between Accounts
* Initial Account Funding
* Transaction History
* Account-wise Transaction History
* MongoDB Transactions & Sessions
* Email Notifications
* Secure Password Hashing using bcrypt

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* Nodemailer

## Project Structure

src/
├── controllers/
├── models/
├── routes/
├── middlewares/
├── services/
├── config/

## API Endpoints

### Authentication

POST /register
POST /login
POST /logout

### Accounts

POST /create
GET /get-accounts
GET /account-balance/:accountId

### Transactions

POST /initiate-funds
POST /transfer
GET /history
GET /history/:accountId

## Installation

1. Clone Repository

git clone <https://github.com/ManviKaushik227/Banking-transaction-system.git>

2. Install Dependencies

npm install

3. Create .env file

PORT=3000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_password

4. Start Server

npm start

git## Author

Manvi Kaushik
