from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.routes.chat import router as chat_router

app = FastAPI(
    title="MyGPT API",
    description="Backend for MyGPT Personal AI Assistant",
    version="1.0.0",
)

# Allow communication from React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(chat_router, prefix="/api")


@app.get("/")
def home():
    return {"message": "Welcome to MyGPT!", "status": "Backend is running"}


@app.get("/api/health")
def health_check():
    return {"status": "healthy", "application": "MyGPT"}
