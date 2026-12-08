# CV Analyzer

CV Analyzer is a full-stack web app that compares a CV with a job description. Upload a PDF and paste a job posting to see a match score, the skills that overlap, the skills from the posting that the app did not find in the CV, and suggestions for improving the application.

## How it works

1. **Read the CV.** FastAPI receives the PDF and job description. The backend extracts text from the PDF with pdfplumber.
2. **Extract skills.** A Llama model accessed through Groq identifies technical skills explicitly mentioned in each text. The backend normalizes the results and compares skill names using RapidFuzz.
3. **Score the match.** The backend computes cosine similarity between embeddings from `all-MiniLM-L6-v2`. It combines text similarity, skill overlap, and a small coverage bonus using a fixed Python formula.
4. **Generate feedback.** The LLM uses the CV, the posting, and the skill comparison to suggest improvements. The React interface displays the results.

The match score is a project-specific heuristic and can exceed 100 with the current weights. A missing skill means the app did not find a match in the submitted text.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Axios |
| Backend | Python, FastAPI, Uvicorn |
| Document processing and matching | pdfplumber, Sentence Transformers, scikit-learn, RapidFuzz |
| LLM | Llama 3.1 8B Instant via the Groq API |

## Run locally

You’ll need Python 3, Node.js 20.19+ in the 20.x line or Node.js 22.12+, npm, and a Groq API key. The backend may download the embedding model the first time it starts.

### 1. Start the backend

Run these commands from the repository root in PowerShell.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install fastapi uvicorn python-multipart pdfplumber sentence-transformers scikit-learn numpy python-dotenv requests rapidfuzz
```

On macOS or Linux, use `.venv/bin/python` in place of `.\.venv\Scripts\python.exe`.

Create a `.env` file in the repository root with your own key. Keep this file and the local `uploads/` directory out of version control.

```dotenv
GROQ_API_KEY=your_groq_api_key_here
```

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

The API runs at [localhost:8000](http://localhost:8000). Interactive API documentation is available at [localhost:8000/docs](http://localhost:8000/docs).

### 2. Start the frontend

Open a second terminal at the repository root.

```sh
cd front/react
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Upload a PDF with selectable text, paste a job description, and run the analysis.

## API

`POST /analyze` accepts a `multipart/form-data` request.

| Field | Type | Description |
| --- | --- | --- |
| `cv` | PDF file | CV to analyze |
| `job_description` | String | Job posting text |

The response includes `match_score`, `similarity_score`, `strong_skills`, `missing_skills`, and `feedback`.

## Verify the setup

1. Use a sample CV that mentions Python and SQL. Paste a job description that explicitly asks for Python, SQL, and Docker.
2. Submit the analysis and check that Python and SQL appear among the matching skills and Docker appears among the missing skills.
3. Check that the feedback reflects the submitted documents and that the score appears in the interface.

Image-only PDFs need OCR before upload. The app saves the uploaded PDF locally in `uploads/` and sends extracted CV text and the job description to the Groq API. Use sample documents when demonstrating the app.

## Project structure

```text
app/
  main.py                 FastAPI entry point
  routes/                 Analysis endpoint
  services/               PDF extraction, embeddings, matching, and LLM feedback
  models/                 API response schema
front/react/              React and TypeScript frontend
```
