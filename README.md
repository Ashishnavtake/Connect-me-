# AI Portfolio Studio

A premium full-stack AI portfolio built with Next.js, Tailwind CSS, Framer Motion, Lenis, FastAPI, and Supabase-ready content models.

## Structure

- `frontend/` - Next.js App Router portfolio UI
- `backend/` - FastAPI inference service
- `supabase/schema.sql` - starter PostgreSQL schema
- `.github/workflows/ci.yml` - CI pipeline

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Create `frontend/.env.local` from `frontend/.env.example`.

## Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Create `backend/.env` from `backend/.env.example`.

## Features

- Editorial dark UI inspired by the supplied reference
- AI hero section with live sentiment playground and loading/fallback states
- Project deep-dive cards with metrics, stack, and outcomes
- Responsive architecture diagram rendered in SVG
- Bento-style resume and skills layout
- Supabase-ready data schema for projects, blogs, and contact leads
- Dockerfiles for frontend and backend
- GitHub Actions CI

## Deployment

- Frontend: Vercel
- Backend: Docker or AWS ECS/App Runner
- Database: Supabase PostgreSQL
# Connect-me-
