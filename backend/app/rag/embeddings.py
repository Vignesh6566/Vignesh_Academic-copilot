from langchain_openai import OpenAIEmbeddings
from langchain_huggingface import HuggingFaceEmbeddings
from app.core.config import settings

def get_embeddings():
    if settings.OPENAI_API_KEY:
        return OpenAIEmbeddings(openai_api_key=settings.OPENAI_API_KEY)
    
    # Use HuggingFace local embeddings for reliability (auto-downloads)
    # This ensures RAG works even if user hasn't pulled 'nomic-embed-text' in Ollama
    return HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
