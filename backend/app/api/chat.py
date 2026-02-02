from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from typing import List, Optional
from app.llm.model import get_llm
from app.llm.prompts import get_chat_prompt, get_general_prompt
from langchain_core.output_parsers import StrOutputParser
from app.rag.retriever import get_retriever
from langchain_core.runnables import RunnablePassthrough
from app.utils.helpers import format_docs
from app.memory.conversation import get_history, add_turn, list_sessions

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = "default"

class ChatResponse(BaseModel):
    response: str
    session_id: str

class SessionInfo(BaseModel):
    id: str
    title: str

@router.get("/sessions", response_model=List[SessionInfo])
async def get_sessions():
    return list_sessions()

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        session_id = request.session_id or "default"
        
        llm = get_llm()
        retriever = get_retriever()
        
        # Setup Prompt based on context
        docs = []
        if retriever:
            try:
                docs = retriever.invoke(request.message)
            except Exception as e:
                print(f"Retrieval Error: {e}")
                docs = []
        
        context_str = format_docs(docs) if docs else ""
        
        if context_str:
            prompt = get_chat_prompt() # RAG Prompt
        else:
            prompt = get_general_prompt() # General Prompt
        
        chain = prompt | llm | StrOutputParser()
        
        # Execute Chain
        try:
            response = chain.invoke({
                "context": context_str,
                "history": get_history(session_id),
                "input": request.message
            })
        except Exception as llm_error:
            print(f"LLM Error: {llm_error}")
            # Fallback to SmartMockLLM for testing
            try:
                from app.llm.model import SmartMockLLM
                print("Falling back to SmartMockLLM...")
                mock_llm = SmartMockLLM()
                mock_chain = prompt | mock_llm | StrOutputParser()
                response = mock_chain.invoke({
                    "context": context_str,
                    "history": get_history(session_id),
                    "input": request.message
                })
            except Exception as mock_error:
                print(f"Mock Error: {mock_error}")
                response = "I'm currently having trouble connecting to my AI core. Please ensure Ollama is running and has finished downloading the required model."

        # Save to memory
        add_turn(session_id, request.message, response)
        
        return ChatResponse(response=response, session_id=session_id)
    except Exception as e:
        print(f"API Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
