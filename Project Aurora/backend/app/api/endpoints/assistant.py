from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.openai_service import generate_assistant_response

router = APIRouter()

class AssistantRequest(BaseModel):
    prompt: str

class AssistantResponse(BaseModel):
    reply: str

@router.post('/', response_model=AssistantResponse)
async def ask_assistant(request: AssistantRequest) -> AssistantResponse:
    try:
        response = await generate_assistant_response(request.prompt)
        return {'reply': response}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))
