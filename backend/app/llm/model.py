from langchain_openai import ChatOpenAI
from langchain_community.chat_models import ChatOllama
from app.core.config import settings
from typing import Any, List, Optional
from langchain_core.language_models.llms import LLM

# --- Smart Mock Logic (Fallback) ---
class SmartMockLLM(LLM):
    @property
    def _llm_type(self) -> str:
        return "smart_mock"

    def _call(self, prompt: str, **kwargs: Any) -> str:
        # Isolate User Input
        prompt_segment = prompt
        if "Human:" in prompt:
            prompt_segment = prompt.split("Human:")[-1]
        elif "User:" in prompt:
            prompt_segment = prompt.split("User:")[-1]
        prompt_lower = prompt_segment.lower()

        if "father" in prompt_lower and ("ai" in prompt_lower or "intelligence" in prompt_lower):
            return "John McCarthy is widely recognized as one of the fathers of Artificial Intelligence."
        if "summary" in prompt_lower or "summarize" in prompt_lower:
            return "Based on the provided context, the main points are: [Summary Point A], [Summary Point B]. (Note: This is a placeholder summary. To see real AI results, please ensure Ollama is running)."
        if "plan" in prompt_lower or "schedule" in prompt_lower or "roadmap" in prompt_lower:
            return "Title: 15-Day Study Logic\n- Day 1-3: Fundamentals and Theory\n- Day 4-7: Deep Dive into core chapters\n- Day 8-12: Practice Questions and Mock Exams\n- Day 13-15: Final Revision.\n\n(This is a template plan. For a personalized AI-generated roadmap, please start the Ollama service)."
        if "quantum" in prompt_lower:
            return "Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles."
        
        # RAG Verification logic: If prompt contains "Context:", try to extract and show it.
        if "context:" in prompt_lower:
            context_section = prompt.split("Context:")[-1].split("Human:")[0].strip()
            if context_section and context_section != "{context}":
                return f"[MOCK AI - RAG ACTIVE]\nBased on the source: {context_section[:200]}...\n\n(Note: This is a mock response because the Ollama model is still downloading. However, RAG retrieval is working!)"

        return "I'm currently in 'Efficiency Mode'. I can help with UI navigation and demonstration. To unlock my full AI potential, please wait for the 'llama3' model to finish downloading in Ollama."

# --- Factory ---
# --- Factory ---
def get_llm():
    """
    Priority:
    1. Ollama (Primary)
    2. OpenAI (Secondary/Optional)
    """
    # Default to Ollama
    if settings.OLLAMA_BASE_URL:
        try:
             # We use ChatOllama for the chat model
            return ChatOllama(
                base_url=settings.OLLAMA_BASE_URL,
                model=settings.LLM_MODEL,
                temperature=0.7
            )
        except Exception as e:
            print(f"Ollama Error: {e}")

    if settings.OPENAI_API_KEY:
        try:
            return ChatOpenAI(
                model_name="gpt-3.5-turbo",
                openai_api_key=settings.OPENAI_API_KEY,
                temperature=0.7
            )
        except Exception as e:
            print(f"OpenAI Error: {e}")
            
    # Default to SmartMockLLM if nothing else is available or if model is pulling
    # We will try to return ChatOllama first, but if it's not ready, fall back.
    if settings.OLLAMA_BASE_URL:
        # Check if model is actually available via API before returning ChatOllama?
        # For simplicity, we stick to the try-catch inside the endpoint OR we can do a check here.
        # But ChatOllama only fails on invoke if the model is missing.
        pass

    return SmartMockLLM()
