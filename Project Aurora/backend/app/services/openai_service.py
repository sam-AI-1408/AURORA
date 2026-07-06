import httpx
from app.core.config import settings

OPENAI_CHAT_URL = 'https://api.openai.com/v1/chat/completions'

async def generate_assistant_response(prompt: str) -> str:
    if not settings.OPENAI_API_KEY:
        return 'OpenAI API key is not configured. Set OPENAI_API_KEY in environment variables.'

    headers = {
        'Authorization': f'Bearer {settings.OPENAI_API_KEY}',
        'Content-Type': 'application/json',
    }
    payload = {
        'model': 'gpt-3.5-turbo',
        'messages': [
            {'role': 'system', 'content': 'You are an AI cybersecurity analyst helping security teams with incident analysis and threat response.'},
            {'role': 'user', 'content': prompt},
        ],
        'temperature': 0.2,
        'max_tokens': 550,
    }

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(OPENAI_CHAT_URL, json=payload, headers=headers)
        response.raise_for_status()
        result = response.json()
        return result['choices'][0]['message']['content'].strip()
