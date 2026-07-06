# AURORA
AI-Powered Autonomous Cyber Defense Platform

## Overview
Aurora is an enterprise-grade cybersecurity SaaS prototype built with:

- Frontend: Next.js 15, React 19, TypeScript, TailwindCSS, Framer Motion, TanStack Query
- Backend: FastAPI, Python, SQLAlchemy, PostgreSQL, JWT, OAuth2
- AI: OpenAI integration, Google OAuth, modular security pipeline
- Deployment: Docker, Docker Compose, Nginx

## Setup
1. Copy `.env.example` to `.env`
2. Configure API keys and secrets
3. Run with Docker Compose:

```bash
docker compose up --build
```

## Services
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Features
- Premium SOC-style dashboard
- Google OAuth login with JWT sessions
- AI Cyber Assistant powered by OpenAI
- URL and email analysis modules
- Threat intelligence endpoints
- Alerts, reports, settings, device health pages
- Responsive dark theme with glassmorphism

## Structure
- `frontend/` - Next.js application
- `backend/` - FastAPI backend
- `nginx/` - reverse proxy config

## Notes
- This project includes real integration hooks for OpenAI and security APIs.
- Seed data is created on backend startup when the database is empty.
