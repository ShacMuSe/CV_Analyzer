from pydantic import BaseModel
from typing import List, Dict, Any, Optional


class AnalysisResponse(BaseModel):
    match_score: float
    similarity_score: float
    strong_skills: List[str]
    missing_skills: List[str]
    feedback: Dict[str, Any]