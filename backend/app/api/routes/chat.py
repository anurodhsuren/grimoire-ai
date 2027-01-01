from fastapi import APIRouter
from pydantic import BaseModel

from ai_engine.llm.ollama_client import generate_response

router = APIRouter()


class ChatRequest(BaseModel):
    messages: list[dict[str, str]]


@router.post("/chat")
async def chat(request: ChatRequest):

    response = await generate_response(request.messages)

    return {"response": response}
