from fastapi import APIRouter, UploadFile, File, HTTPException
import shutil
import tempfile
import os
from app.rag.loader import load_pdf
from app.rag.splitter import split_documents
from app.rag.vector_store import add_documents_to_store

router = APIRouter()

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    # Save to temp file
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        shutil.copyfileobj(file.file, tmp)
        tmp_path = tmp.name
        
    try:
        # 1. Load
        docs = load_pdf(tmp_path)
        
        # 2. Split
        chunks = split_documents(docs)
        
        # 3. Store
        add_documents_to_store(chunks)
        
        return {
            "filename": file.filename, 
            "status": "success", 
            "chunks_processed": len(chunks),
            "message": "File processed and indexed successfully."
        }
        
    except Exception as e:
        print(f"Upload Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Cleanup
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
