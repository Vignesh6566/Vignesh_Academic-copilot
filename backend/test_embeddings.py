from app.rag.embeddings import get_embeddings
try:
    print("Initializing embeddings...")
    embeddings = get_embeddings()
    test_text = "This is a test."
    vector = embeddings.embed_query(test_text)
    print(f"Embeddings success! Vector length: {len(vector)}")
except Exception as e:
    print(f"Embeddings Error: {e}")
