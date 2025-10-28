# Expense Tracker - Selego Technical Assessment

A simple expense tracking application built with React, Node.js/Express, and MongoDB.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- Email service account (Brevo/Sendinblue recommended)

### Backend Setup

1. Navigate to backend directory:
```bash
   cd backend
```

2. Install dependencies:
```bash
   npm install
```

3. Create a `.env` file based on `.env.example` and add your credentials

4. Start the server:
```bash
   npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
   cd frontend
```

2. Install dependencies:
```bash
   npm install
```

3. Start the development server:
```bash
   npm start
```

## Project Structure
```
expense-tracker/
├── backend/
│   ├── models/
│   │   ├── Category.js
│   │   └── Expense.js
│   ├── routes/
│   │   ├── categories.js
│   │   └── expenses.js
│   ├── services/
│   │   └── emailService.js
│   ├── server.js
│   ├── .env
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
└── README.md
```

## Time Spent
- Setup: TBD
- Backend: TBD
- Frontend: TBD
- Testing: TBD

## Decisions Made
- TBD

## Challenges Faced
- TBD