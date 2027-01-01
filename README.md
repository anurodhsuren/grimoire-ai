\# Grimoire AI



\*\*A Personal AI Assistant Powered by Local Large Language Models\*\*



Grimoire AI is a locally hosted AI assistant designed to provide a ChatGPT-like conversational experience using open-source Large Language Models (LLMs). It combines a React-based frontend, a FastAPI backend, and Ollama to run AI models locally.



The goal is to build a modular AI assistant with conversational capabilities, persistent memory, document-based retrieval, and intelligent agents.



\---



\## Screenshots



\### Chat Interface

!\[Grimoire AI Chat Interface](docs/screenshots/chat-interface.png)



\### AI Response

!\[Grimoire AI Response](docs/screenshots/ai-response.png)



\### Application Overview

!\[Grimoire AI Application](docs/screenshots/application-overview.png)



\---



\## Features



\- \*\*Local LLM Integration:\*\* Run open-source language models locally using Ollama.

\- \*\*Conversational AI:\*\* Send messages and receive AI-generated responses.

\- \*\*Modern UI:\*\* ChatGPT-inspired interface built with React.

\- \*\*FastAPI Backend:\*\* REST API for handling chat requests.

\- \*\*Modular Architecture:\*\* Separate components for LLM integration, memory, RAG, agents, and tools.

\- \*\*Privacy-Focused:\*\* Local model inference without relying on a hosted LLM API.



\### Planned Features



\- Persistent conversation history and long-term memory.

\- Retrieval-Augmented Generation (RAG) for document understanding.

\- Document upload and semantic search.

\- Voice input and transcription.

\- AI agents and external tool integration.



\---



\## Tech Stack



| Component | Technology |

|---|---|

| Frontend | React.js, Vite, JavaScript |

| Backend | Python, FastAPI |

| LLM Runtime | Ollama |

| Language Model | Llama 3.2 |

| Embedding Model | nomic-embed-text |

| HTTP Client | HTTPX |

| API Documentation | Swagger UI |



\---



\## Architecture



```text

&#x20;                USER

&#x20;                  |

&#x20;                  v

&#x20;         React Frontend (Vite)

&#x20;                  |

&#x20;                  v

&#x20;            FastAPI Backend

&#x20;                  |

&#x20;                  v

&#x20;            AI Engine Layer

&#x20;                  |

&#x20;                  v

&#x20;             Ollama Runtime

&#x20;                  |

&#x20;                  v

&#x20;              Llama 3.2

&#x20;                  |

&#x20;                  v

&#x20;            AI Response

&#x20;                  |

&#x20;                  v

&#x20;         React Chat Interface

```



\---



\## Project Structure



```text

Grimoire-AI/

│

├── ai\_engine/

│   ├── agents/

│   ├── llm/

│   │   ├── \_\_init\_\_.py

│   │   └── ollama\_client.py

│   ├── memory/

│   ├── prompts/

│   ├── rag/

│   └── tools/

│

├── backend/

│   └── app/

│       └── api/

│           └── routes/

│               └── chat.py

│   └── main.py

│   └── requirements.txt

│

├── frontend/

│   └── src/

│       ├── components/

│       ├── services/

│       ├── App.jsx

│       ├── App.css

│       └── index.css

│

├── data/

├── docs/

│   └── screenshots/

├── tests/

├── .gitignore

└── README.md

```



\---



\## Getting Started



\### Prerequisites



Make sure you have installed:



\- Python 3.12+

\- Node.js and npm

\- Git

\- \[Ollama](https://ollama.com/)



\### 1. Clone the Repository



```bash

git clone https://github.com/anurodhsuren/grimoire-ai.git

cd grimoire-ai

```



\### 2. Set Up the Python Environment



```bash

python -m venv .venv

.venv\\Scripts\\activate

```



\### 3. Install Backend Dependencies



```bash

pip install -r backend/requirements.txt

```



\### 4. Download the LLM



```bash

ollama pull llama3.2

```



For future embedding functionality:



```bash

ollama pull nomic-embed-text

```



\### 5. Start Ollama



```bash

ollama serve

```



Keep this terminal running.



\### 6. Start the FastAPI Backend



Open another terminal from the project root:



```bash

.venv\\Scripts\\activate

python -m uvicorn backend.main:app --reload --port 8000

```



Backend URL:



`http://127.0.0.1:8000`



Swagger API documentation:



`http://127.0.0.1:8000/docs`



\### 7. Start the Frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the Vite URL displayed in your terminal, usually:



`http://localhost:5173`



\---



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/` | Backend welcome message |

| GET | `/api/health` | Backend health check |

| POST | `/api/chat` | Generate an AI response |



\### Chat API Example



\*\*Request:\*\*



```json

{

&#x20; "messages": \[

&#x20;   {

&#x20;     "role": "user",

&#x20;     "content": "Explain machine learning."

&#x20;   }

&#x20; ]

}

```



\*\*Response:\*\*



```json

{

&#x20; "response": "Machine learning is a branch of artificial intelligence..."

}

```



\---



\## Development Roadmap



\- \[x] Project initialization and GitHub setup

\- \[x] React frontend foundation

\- \[x] FastAPI backend setup

\- \[x] Ollama integration

\- \[x] Llama 3.2 response generation through API

\- \[ ] Complete frontend-backend integration

\- \[ ] Persistent conversation storage

\- \[ ] Long-term memory implementation

\- \[ ] RAG pipeline

\- \[ ] Document upload and retrieval

\- \[ ] Voice interaction

\- \[ ] Agent-based workflows



\---



\## Project Goals



Grimoire AI is an ongoing project focused on understanding and implementing the core components behind modern AI assistants, including LLM integration, embeddings, memory systems, retrieval pipelines, and autonomous agents.



\*\*Built as a hands-on exploration of Generative AI and full-stack AI engineering.\*\*



\---



\## Author



\*\*Anurodh Suren\*\*



GitHub: \[@anurodhsuren](https://github.com/anurodhsuren)



Project Repository: \[Grimoire AI](https://github.com/anurodhsuren/grimoire-ai)



\---



\*This project is actively under development.\*

