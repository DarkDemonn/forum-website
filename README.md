Modern Discussion Forum — ForumX

This workspace contains a starter full-stack discussion forum.

Folders:
- frontend/: React + Vite + Tailwind frontend
- backend/: Express + MongoDB backend

Quick start (Windows PowerShell):

# Backend
cd forum-website/backend
# copy .env.example -> .env and set MONGODB_URI and JWT_SECRET
npm install
npm run dev

# Frontend
cd forum-website/frontend
npm install
npm run dev

Notes:
- Frontend expects the backend API at VITE_API_URL (defaults to http://localhost:5000/api)
- This is a scaffold for development; add production-ready auth (httpOnly cookies), input validation, rate-limiting, tests, and CI before deploying.
