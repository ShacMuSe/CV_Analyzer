from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")


def get_embedding(text: str):
    """
    Robust embedding: avoids long-text bias by averaging chunks
    """
    if not text:
        return np.zeros(384)

    chunks = text.split(".")
    vectors = model.encode(chunks, convert_to_numpy=True)

    return np.mean(vectors, axis=0)


def compute_similarity(cv_embedding, job_embedding):
    similarity = cosine_similarity(
        [cv_embedding],
        [job_embedding]
    )[0][0]

    return round(float(similarity * 100), 2)