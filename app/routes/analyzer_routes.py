from fastapi import APIRouter, UploadFile, File, Form
from app.services.pdf_service import extract_text_from_pdf
from app.services.embedding_service import get_embedding, compute_similarity
from app.services.skills_extractor import extract_skills
from app.services.matching_service import match_skills, compute_score
from app.services.ai_feedback_service import generate_feedback
from app.models.response_model import AnalysisResponse
import shutil
import os
from pydantic import BaseModel
from typing import List, Dict, Any, Optional

router = APIRouter()

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_cv(
    cv: UploadFile = File(...),
    job_description: str = Form(...)
):

    file_path = os.path.join(UPLOAD_FOLDER, cv.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(cv.file, buffer)

    # -------------------------
    # 1. Extract text
    # -------------------------
    cv_text = extract_text_from_pdf(file_path)

    # -------------------------
    # 2. Embedding score (soft signal)
    # -------------------------
    cv_emb = get_embedding(cv_text)
    job_emb = get_embedding(job_description)
    similarity_score = compute_similarity(cv_emb, job_emb)

    # -------------------------
    # 3. Skill extraction (LLM only)
    # -------------------------
    cv_skills = extract_skills(cv_text)
    job_skills = extract_skills(job_description)

    # -------------------------
    # 4. Deterministic matching
    # -------------------------
    strong_skills, missing_skills = match_skills(cv_skills, job_skills)

    match_score = compute_score(
    strong_skills,
    job_skills,
    similarity_score
)

    # -------------------------
    # 5. AI explanation only
    # -------------------------
    feedback = generate_feedback(
        cv_text,
        job_description,
        strong_skills,
        missing_skills
    )

    # -------------------------
    # 6. Final response
    # -------------------------
    return AnalysisResponse(
        match_score=match_score,
        similarity_score=similarity_score,
        feedback=feedback,
        strong_skills=strong_skills,
        missing_skills=missing_skills
    )