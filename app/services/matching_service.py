from rapidfuzz import fuzz

import re

def normalize(skill: str) -> str:
    return re.sub(r"[^\w\s]", " ", skill).lower().strip()


def is_match(a: str, b: str, threshold=85):
    return fuzz.ratio(a, b) >= threshold


def match_skills(cv_skills, job_skills):
    cv_norm = [normalize(s) for s in cv_skills]
    job_norm = [normalize(s) for s in job_skills]

    strong = []
    missing = []

    for j in job_norm:
        found = any(is_match(j, c) for c in cv_norm)
        if found:
            strong.append(j)
        else:
            missing.append(j)

    return strong, missing


def compute_score(strong, job_skills, similarity_score):
    if not job_skills:
        return 0

    skill_score = len(strong) / len(job_skills) * 100

    # normalize embedding score (0–100 already)
    embedding_score = similarity_score

    # small bonus for coverage quality
    coverage_bonus = min(len(strong) / 10, 1) * 10

    final_score = (
        0.8 * skill_score +
        0.35 * embedding_score +
        0.1 * coverage_bonus
    )

    return round(final_score, 2)