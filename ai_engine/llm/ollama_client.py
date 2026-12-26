import httpx

OLLAMA_URL = "http://127.0.0.1:11434/api/chat"
MODEL_NAME = "llama3.2"


async def generate_response(messages: list[dict[str, str]]) -> str:
    """
    Sends conversation messages to Ollama
    and returns the generated AI response.
    """

    payload = {"model": MODEL_NAME, "messages": messages, "stream": False}

    async with httpx.AsyncClient(timeout=180.0) as client:
        response = await client.post(OLLAMA_URL, json=payload)

        response.raise_for_status()

        result = response.json()

        return result["message"]["content"]
