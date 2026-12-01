
# Personal Finance & Expense Tracker

A full-stack web application to manage personal finances by tracking income, expenses, and transactions.

This project is built using React, Node.js, Express.js, and MongoDB.

## Features

- Add income and expense transactions
- View all transactions
- Update existing transactions
- Delete transactions
- Store transaction data in MongoDB
- REST API built with Express.js

## Tech Stack

### Frontend
- React.js
- Vite
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Tools
- Git & GitHub
- Postman
- VS Code

## Installation & Setup

### 1. Clone the repository

git clone https://github.com/drishtyyagyavalkya/finance-tracker.git

### 2. Navigate to the project folder

cd finance-tracker

### 3. Setup the backend

cd backend
npm install
node server.js

### 4. Setup the frontend

Open a new terminal:

cd finance-tracker/frontend
npm install
npm run dev

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/transactions | Get all transactions |
| POST | /api/transactions | Add a new transaction |
| GET | /api/transactions/:id | Get a transaction by ID |
| PUT | /api/transactions/:id | Update a transaction |
| DELETE | /api/transactions/:id | Delete a transaction |

## Future Improvements

- User registration and login
- Interactive financial dashboard
- Monthly income and expense reports
- Budget management
- Data visualization using charts
- Responsive design for mobile devices
