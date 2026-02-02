import sys
import os
import requests

# Add current path to sys.path to ensure imports work if run directly
sys.path.append(os.getcwd())

def test_rag_upload():
    print("Testing Upload...")
    # Create a dummy pdf content
    from fpdf import FPDF
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)
    pdf.cell(200, 10, txt="Academic Copilot is an AI assistant for students.", ln=1, align="C")
    pdf.cell(200, 10, txt="It uses RAG to answer questions based on uploaded documents.", ln=2, align="C")
    pdf.cell(200, 10, txt="Phase 2 completes the document processing pipeline.", ln=3, align="C")
    
    pdf_path = "test_doc.pdf"
    pdf.output(pdf_path)
    
    url = "http://localhost:8000/api/upload"
    files = {'file': open(pdf_path, 'rb')}
    try:
        response = requests.post(url, files=files)
        print(f"Upload Status: {response.status_code}")
        print(f"Upload Response: {response.json()}")
    except Exception as e:
        print(f"Upload Failed: {e}")
    finally:
        files['file'].close()
        if os.path.exists(pdf_path):
            os.remove(pdf_path)

def test_rag_query():
    print("\nTesting Query...")
    url = "http://localhost:8000/api/chat"
    payload = {"message": "What is Academic Copilot?"}
    try:
        response = requests.post(url, json=payload)
        print(f"Query Status: {response.status_code}")
        print(f"Query Response: {response.json()}")
    except Exception as e:
        print(f"Query Failed: {e}")

if __name__ == "__main__":
    # Wait for server to be ready?
    # This script assumes server is running on 8000
    try:
        import fpdf
    except ImportError:
        print("Please install fpdf: pip install fpdf")
        exit(1)
        
    test_rag_upload()
    test_rag_query()
