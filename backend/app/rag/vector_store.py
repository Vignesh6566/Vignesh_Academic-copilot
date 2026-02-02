from langchain_chroma import Chroma
from app.rag.embeddings import get_embeddings
import os

PERSIST_DIRECTORY = "./chroma_db"

def get_vector_store():
    embeddings = get_embeddings()
    if not os.path.exists(PERSIST_DIRECTORY):
        os.makedirs(PERSIST_DIRECTORY)
        
    return Chroma(
        persist_directory=PERSIST_DIRECTORY,
        embedding_function=embeddings
    )

def add_documents_to_store(chunks):
    vector_store = get_vector_store()
    vector_store.add_documents(chunks)
