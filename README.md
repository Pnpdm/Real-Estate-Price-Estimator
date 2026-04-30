# PropSense MERN Real Estate Price Prediction

A full-stack MERN application with authentication and a real estate price prediction dashboard.

## Structure

- `backend/` - Express API with MongoDB authentication
- `frontend/` - React client with Login, Sign Up, Create Account, and Dashboard pages

## Setup

1. Copy `.env.example` to `backend/.env`
2. Update `MONGO_URI` and `JWT_SECRET`

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm start
```

The React app runs on `http://localhost:3000` and talks to backend `http://localhost:5000`.
