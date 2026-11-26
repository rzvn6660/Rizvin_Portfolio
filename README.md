# Rizvin Portfolio — Mohammed Rizvin MK

Personal AI Engineering portfolio for **Mohammed Rizvin MK**, focused on **Generative AI, LLMs, NLP, AI Agents, and Speech AI**.

Live site: https://rizvin-portfolio.vercel.app/

## Featured Projects

### ORMA AI — *Public Beta (`Jun 2026 – Aug 2026`)*
Voice-first AI memory and daily living assistant with deterministic medication safety workflows and caregiver alerts.
- **Repository:** https://github.com/rzvn6660/orma-ai
- **Live Demo:** https://app-orma-ai.onrender.com
- **Architecture & Stack:** FastAPI, React, Vite, SQLAlchemy (with PostgreSQL and SQLite code support), Groq Whisper ASR (`whisper-large-v3-turbo`) with `faster-whisper` local fallback, and Browser Web Speech API TTS.
- **LLM Orchestration:** Code default configures Groq (`qwen/qwen3.8-27b`) primary with Google Gemini (`gemini-3.6-flash`) fallback and optional local Ollama support (runtime Render environment overrides and live database dialect remain unverified externally).
- **Safety & Scope:** Rule-based safety classification bypasses LLM generation for urgent triggers and deterministic medication updates. Evaluated in English (`1.02% WER`, `85.71% exact-match`, `682 ms P50` ASR latency across `7` human English recordings; `15/15` end-to-end scenarios; `451/451` backend tests). Malayalam/multilingual support and medical-document RAG remain experimental.

### TRIEM — *Completed*
Multilingual AI voice assistant designed for tribal and low-resource languages (with `IndicConformer`, `IndicTrans2`, and `IndicParler TTS`).
- **Repository:** https://github.com/rzvn6660/Multilingual-AI
- **Pipeline:** `IndicConformer` ASR → `IndicTrans2` bidirectional translation → SQLite FAQ/query cache → Multi-LLM routing (Groq `llama-3.1-8b-instant`, `llama3-70b-8192`, `mixtral-8x7b-32768`; Google Gemini `gemini-2.5-flash`; local Ollama `llama3` / `phi3`) → `IndicParler TTS`.
- **Evaluated Metrics:** `26.32% WER` and `9.68% CER` on `15` clean Santali ASR samples; `35.75 BLEU` on `30` translation pairs.

### Medi-Fy — *Completed*
AI-powered medicine label extraction and drug information assistant built for noisy packaging photography.
- **Repository:** https://github.com/rzvn6660/Medi-fy
- **Pipeline:** Gradio interface, OpenCV & PIL preprocessing, Pytesseract OCR, Python Regex (`re`) & FuzzyWuzzy matching, OpenFDA API primary lookup, and local CSV (`csv.DictReader`) fallback.

## Resumes

Regional resume previews and downloads are served at `/resume` (`public/resume/resume-uae.pdf` and `public/resume/resume-india.pdf`).

## Tech Stack

- **Frontend:** React 19, Vite 8, React Router DOM, Framer Motion, Lucide React, React Icons
- **Linting & Routing:** Oxlint, Vercel SPA rewrites (`vercel.json`)

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run lint
npm run build
npm run preview
```
