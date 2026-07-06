from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import api_router
from app.core.config import settings
from app.core.init_db import initialize_database

app = FastAPI(
    title='Aurora Cyber Defense API',
    description='Backend API for Aurora security platform',
    version='0.1.0',
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

initialize_database()
app.include_router(api_router, prefix='/api')

@app.get('/')
def root() -> dict:
    return {'status': 'ok', 'message': 'Aurora backend is running.'}
