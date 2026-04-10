# Architecture Notes

## Frontend

- Next.js App Router for SEO, performance, and composable sections
- Tailwind CSS for layout and visual system
- Framer Motion and Lenis for motion and smooth scroll
- SWR for cached backend health fetches

## Backend

- FastAPI serving inference and health endpoints
- Lightweight sentiment demo for hero playground
- Ready to swap with HuggingFace, OpenAI, or custom model endpoints

## Data Layer

- Supabase PostgreSQL stores portfolio projects, blog posts, and contact leads
- Frontend content currently uses local seed data for quick editing
