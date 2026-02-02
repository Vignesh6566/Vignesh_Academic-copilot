from langchain_community.document_loaders import PyPDFLoader, DirectoryLoader

def load_pdf(file_path: str):
    loader = PyPDFLoader(file_path)
    return loader.load()

def load_directory(directory_path: str):
    """
    Load all PDFs from a directory.
    """
    loader = DirectoryLoader(directory_path, glob="**/*.pdf", loader_cls=PyPDFLoader)
    return loader.load()
