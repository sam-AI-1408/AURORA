# Aurora Backend

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies with Poetry:

```bash
poetry install
```

3. Run the API:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API Routes
- `GET /` - health
- `GET /api/health` - health check
- `POST /api/auth/token` - token endpoint placeholder
- `GET /api/auth/google` - Google OAuth placeholder
- `POST /api/assistant` - AI assistant placeholder

## Notes

This backend includes initial FastAPI scaffolding, configuration management, and an API router structure for core modules.
