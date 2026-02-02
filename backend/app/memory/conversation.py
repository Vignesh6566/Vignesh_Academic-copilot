import json
import os
from langchain_core.messages import HumanMessage, AIMessage

SESSION_FILE = "sessions.json"

class PersistentMemory:
    def __init__(self, session_id):
        self.session_id = session_id
        self.history = self._load()

    def _load(self):
        if os.path.exists(SESSION_FILE):
            try:
                with open(SESSION_FILE, "r") as f:
                    data = json.load(f)
                    return data.get(self.session_id, [])
            except:
                return []
        return []

    def _save(self):
        all_data = {}
        if os.path.exists(SESSION_FILE):
            try:
                with open(SESSION_FILE, "r") as f:
                    all_data = json.load(f)
            except:
                pass
        
        all_data[self.session_id] = self.history
        with open(SESSION_FILE, "w") as f:
            json.dump(all_data, f, indent=2)

    def save_context(self, inputs, outputs):
        input_text = inputs.get("input", "")
        output_text = outputs.get("response", "")
        self.history.append({"role": "user", "content": input_text})
        self.history.append({"role": "assistant", "content": output_text})
        self._save()

    def load_memory_variables(self, _):
        messages = []
        for turn in self.history:
            if turn["role"] == "user":
                messages.append(HumanMessage(content=turn["content"]))
            elif turn["role"] == "assistant":
                messages.append(AIMessage(content=turn["content"]))
        return {"history": messages}

    def clear(self):
        self.history = []
        self._save()

# Global storage (still keep in memory for speed, but synced to disk)
memories = {}

def get_memory(session_id: str = "default"):
    if session_id not in memories:
        memories[session_id] = PersistentMemory(session_id)
    return memories[session_id]

def get_history(session_id: str = "default"):
    return get_memory(session_id).load_memory_variables({})['history']

def add_turn(session_id: str, input_text: str, output_text: str):
    memory = get_memory(session_id)
    memory.save_context({"input": input_text}, {"response": output_text})

def list_sessions():
    if os.path.exists(SESSION_FILE):
        try:
            with open(SESSION_FILE, "r") as f:
                data = json.load(f)
                sessions = []
                for sid, history in data.items():
                    title = history[0]["content"][:30] + "..." if history else "New Chat"
                    sessions.append({"id": sid, "title": title})
                return sessions
        except:
            return []
    return []
