import os
import requests
import json
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")


def extract_skills(text: str):
    url = "https://api.groq.com/openai/v1/chat/completions"

    prompt = f"""
Extract ONLY technical skills explicitly mentioned.

Return STRICT JSON:
{{
  "skills": []
}}

RULES:
- No inference
- No guessing
- Only exact words from text
- No explanations

TEXT:
{text}
"""

    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }

    body = {
        "model": "llama-3.1-8b-instant",
        "temperature": 0,
        "messages": [
            {"role": "system", "content": "Return only JSON."},
            {"role": "user", "content": prompt}
        ]
    }

    response = requests.post(url, headers=headers, json=body)
    data = response.json()

    content = data["choices"][0]["message"]["content"]

    try:
        return json.loads(content)["skills"]
    except:
        return []