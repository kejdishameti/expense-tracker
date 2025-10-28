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
- Setup: 30 minutes
- Backend: 90 minutes
- Frontend: 60 minutes
- Email Integration: 45 minutes
- Testing: 15 minutes
**Total: ~4 hours**

## Decisions Made
- Used Brevo (Sendinblue) for email service due to simple API and free tier
- Set budget limit to $1000 (configurable via .env)
- Email alert triggers when creating an expense that pushes total over limit
- Used inline styles in React components for simplicity (no CSS framework)
- Kept data structure flat as per Selego coding standards

## Challenges Faced
- Initial MongoDB authentication issue - resolved by adding EMAIL_TO to .env
- Email service setup required careful API key configuration
- Overall completed within time limit with all core features working

## Email Service Setup
Using Brevo (Sendinblue):
1. Sign up at https://www.brevo.com/
2. Get API key from Settings → SMTP & API → API Keys
3. Add to .env file as EMAIL_API_KEY
4. Email alerts sent automatically when total expenses exceed $1000