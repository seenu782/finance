# Finance Tracker — Frontend (React + Vite)

React SPA for the Personal Finance Tracker. Talks to the Spring Boot backend via a JWT-secured REST API.

## Stack
- React 18 + Vite
- React Router v6
- Axios (with JWT interceptor)
- Recharts (dashboard charts)
- Tailwind CSS

## Setup (Visual Studio Code)

1. Open this folder (`finance-frontend`) in VS Code.
2. Install dependencies:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env` and set the backend URL if it differs from the default:
   ```
   VITE_API_BASE_URL=http://localhost:8080/api
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
5. Open http://localhost:5173 — make sure the backend (`finance-backend`) is running on port 8080 first.

## Build for production
```
npm run build
```
Output goes to `dist/`.

## Project structure
```
src/
  api/          axios client + API service functions
  components/   Navbar, PrivateRoute, MonthYearPicker
  context/      AuthContext (JWT/user state)
  pages/        Home, Login, Signup, Dashboard, Transactions, Budgets, Export
  App.jsx       routes
  main.jsx      entry point
```

## Notes
- JWT token is stored in `localStorage` and attached to every request automatically.
- A 401 response anywhere logs the user out and redirects to `/login`.
- Dashboard, Transactions, Budgets, and Export pages are all protected — you must sign up / log in first.
