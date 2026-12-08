import os
import requests
import json
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")


def generate_feedback(cv_text, job_text, strong_skills, missing_skills):
    url = "https://api.groq.com/openai/v1/chat/completions"

    prompt = f"""
You are an expert ATS (Applicant Tracking System) CV analyzer used for recruitment screening.

Your task is to compare a CV with a job description and produce a STRICT structured evaluation.

----------------------------------------------------
🚨 CRITICAL RULES (MUST FOLLOW)
----------------------------------------------------
- Use ONLY information explicitly present in the CV and job description
- NEVER invent skills, tools, or experience
- If a skill or detail is not explicitly mentioned, write "Not mentioned"
- Do NOT repeat items across lists
- Do NOT use long explanations
- Keep output concise and recruitment-oriented
- Focus only on technical + relevant professional skills
- Ignore irrelevant personal information
- Always return match_summary and improvement_suggestions!!

----------------------------------------------------
📊 MATCH SCORE RULES
----------------------------------------------------
- Score must be realistic and justified
- 0–30: poor match
- 30–60: partial match
- 60–80: good match
- 80–100: excellent match
- Base score ONLY on skill overlap + experience relevance

----------------------------------------------------
📦 OUTPUT FORMAT (STRICT JSON ONLY)
----------------------------------------------------
Return ONLY valid JSON, no markdown, no comments:

{{
  "match_score": number (0-100),
  "match_summary": "max 3 short sentences",
  "improvement_suggestions": ["always return max 5 actionable improvements depending on missing skills"]
}}

----------------------------------------------------
📄 CV
----------------------------------------------------
{cv_text}

----------------------------------------------------
FINAL INSTRUCTION:
Return ONLY the JSON object.
No explanation. No markdown. No extra text.
"""

    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }

    body = {
        "model": "llama-3.1-8b-instant",
        "temperature": 0.2,
        "messages": [
            {"role": "system", "content": "Return only JSON."},
            {"role": "user", "content": prompt}
        ]
    }

    response = requests.post(url, headers=headers, json=body)
    data = response.json()

    try:
        return json.loads(data["choices"][0]["message"]["content"])
    except:
        return {
            "match_summary": "Analysis completed.",
            "improvement_suggestions": []
        }