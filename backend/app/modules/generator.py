import requests
import json

OLLAMA_URL = "http://localhost:11434/api/generate"

def generate_response(query: str, context: str = "") -> str:

    system_instruction = (
        "You are FinXplain, a senior financial analyst. "
        "Define the term accurately in simple English. "
        "Do not give investment advice. Keep it under 3 sentences."
    )

    prompt = f"Context: {context}\n\nQuestion: {query}"

    payload = {
        "model": "llama3.2",  
        "prompt": prompt,
        "system": system_instruction,
        "stream": False,
        "options": {
            "temperature": 0.3,
            "num_ctx": 2048
        }
    }

    try:
        print(f"⚡ Asking Llama 3.2...")
        response = requests.post(OLLAMA_URL, json=payload)
        if response.status_code == 200:
            return response.json().get("response", "Error: No answer.")
        else:
            return f"Error: Ollama status {response.status_code}"
    except:
        return "System Error: Run 'ollama serve' in terminal."