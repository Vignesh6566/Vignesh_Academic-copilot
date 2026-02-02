from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.llm.model import get_llm
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

router = APIRouter()

class PlanRequest(BaseModel):
    subject: str
    exam_date: str
    topics: str

class PlanResponse(BaseModel):
    schedule: str

@router.post("/plan", response_model=PlanResponse)
async def generate_plan(request: PlanRequest):
    try:
        llm = get_llm()
        
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an expert academic study planner. "
                       "Create a detailed day-by-day study schedule based on the subject, topics, and days remaining. "
                       "Format the output as a clear markdown table or list."),
            ("human", "Subject: {subject}\nExam Date: {exam_date}\nTopics to cover: {topics}\n\nGenerate a study plan.")
        ])
        
        chain = prompt | llm | StrOutputParser()
        
        response = chain.invoke({
            "subject": request.subject,
            "exam_date": request.exam_date,
            "topics": request.topics
        })
        
        return PlanResponse(schedule=response)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
