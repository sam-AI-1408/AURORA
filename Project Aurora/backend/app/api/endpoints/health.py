from fastapi import APIRouter

router = APIRouter()

@router.get('/')
def health_check() -> dict:
    return {'status': 'ok', 'details': 'Aurora backend healthy'}
