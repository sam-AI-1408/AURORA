from fastapi import APIRouter
from app.api.endpoints import alerts, auth, health, assistant

api_router = APIRouter()
api_router.include_router(health.router, prefix='/health', tags=['Health'])
api_router.include_router(auth.router, prefix='/auth', tags=['Auth'])
api_router.include_router(assistant.router, prefix='/assistant', tags=['AI Assistant'])
api_router.include_router(alerts.router, prefix='/alerts', tags=['Alerts'])
