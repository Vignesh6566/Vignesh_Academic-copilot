# Utility helper functions can be added here
def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)
