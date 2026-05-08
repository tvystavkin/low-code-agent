from fastapi import APIRouter, HTTPException

from models.schemas import ChatRequest, ChatResponse
from services.agent import generate_config

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        return await generate_config(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
