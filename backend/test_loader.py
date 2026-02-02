from app.rag.loader import load_pdf
import os

pdf_path = "test_doc.pdf"
if os.path.exists(pdf_path):
    try:
        print(f"Loading {pdf_path}...")
        docs = load_pdf(pdf_path)
        print(f"Success! Loaded {len(docs)} pages.")
        for i, doc in enumerate(docs):
            print(f"Page {i}: {doc.page_content[:100]}...")
    except Exception as e:
        print(f"Load Error: {e}")
else:
    print(f"File {pdf_path} not found.")
