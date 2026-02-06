# 💳 Expense Tracker — Frontend (React + Vite)

🔗 **Live Demo:** d7y9obv9olcor.cloudfront.net

Frontend for the **Personal Expense Tracker**. It connects to an AWS serverless backend (API Gateway + Lambda + DynamoDB) to perform full CRUD on expenses.

## 🚀 Tech Stack
- React (Vite)
- JavaScript (ES6+)
- Fetch/Axios for API calls
- CSS (or your chosen styling method)

## ▶️ Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

#Build & Preview
npm run build
npm run preview

#Configure Backend API
Create or edit src/config.js and set your API base URL:
export const API_BASE_URL = "https://<api-id>.execute-api.<region>.amazonaws.com/dev";

#Endpoints (used by the frontend)
GET /expenses
POST /expenses
PUT /expenses/{expenseId}
DELETE /expenses/{expenseId}

#Project Structure (example)
expense-tracker-frontend/
├─ src/
│  ├─ components/
│  │  ├─ ExpenseForm.jsx
│  │  ├─ ExpenseList.jsx
│  ├─ services/
│  │  └─ api.js
│  ├─ config.js
│  ├─ App.jsx
│  └─ main.jsx
├─ public/
├─ package.json
├─ .gitignore
└─ README.md
