export const projects = [
  {
    slug: 'orma-ai',
    title: 'ORMA AI',
    tagline: 'Voice-first AI memory and daily living assistant.',
    status: 'PUBLIC BETA',
    statusColor: 'beta',
    period: 'Jun 2026 – Aug 2026',
    role: 'Independent Post-Graduation Project',
    cardStack: ['FastAPI', 'React 19', 'Groq Whisper', 'qwen/qwen3.8-27b', 'gemini-3.6-flash'],
    stack: [
      'Python',
      'FastAPI',
      'React 19',
      'Docker',
      'Groq Whisper ASR',
      'Groq (qwen/qwen3.8-27b)',
      'Gemini (gemini-3.6-flash)',
      'Web Speech API',
      'SQLAlchemy (PostgreSQL / SQLite support)'
    ],
    github: 'https://github.com/rzvn6660/orma-ai',
    demo: 'https://app-orma-ai.onrender.com',
    docs: 'https://github.com/rzvn6660/orma-ai/releases/tag/v0.1.0-beta.1',
    featured: true,
    coverImage: '/covers/orma-cover.png',
    coverAlt: 'ORMA AI assistive voice console showing English-first Groq Whisper ASR input, deterministic medication workflows, Groq qwen/qwen3.8-27b and Gemini 3.6 Flash fallback orchestration, and caregiver alerts',
    summary: 'Voice-first AI memory and daily living assistant combining speech AI, LLM orchestration, deterministic medication workflows, and caregiver alerts.',
    overview: {
      problem: 'Elderly users face cognitive fatigue, nested app navigation, multi-dose medication schedules, and safety risks when voice assistants rely purely on generative outputs.',
      solution: 'An English-first voice and touch daily living assistant that keeps safety alerts and medication reminders deterministic while delegating conversational recall to an orchestrated dual-LLM layer.',
      implementation: 'Built with FastAPI, React 19, and Docker using Groq Whisper ASR (with local faster-whisper fallback), browser Web Speech API synthesis, SQLAlchemy with PostgreSQL/SQLite support, and code-level default LLM routing from Groq (qwen/qwen3.8-27b) to Gemini (gemini-3.6-flash).',
      results: 'Evaluated on 7 genuine human English recordings at 1.02% WER, 85.71% exact-match rate, and 682 ms P50 ASR latency (79% WER reduction via explicit language conditioning), with 15/15 English end-to-end scenario categories and 451/451 backend regression tests passing.'
    },
    progressItems: [
      { label: 'English-First Voice (Groq Whisper ASR)', status: 'Evaluated' },
      { label: 'Medication Safety Engine', status: 'Deterministic' },
      { label: 'Emergency Alert Routing', status: 'Deterministic' },
      { label: 'Multilingual ASR & Medical Doc RAG', status: 'Experimental' }
    ],
    problem: 'Aging seniors face cognitive fatigue, complex nested smartphone menus, multi-dose medication regimens, and reliability gaps in general voice assistants. Generic assistants lack deterministic safety guardrails and explicit caregiver authorization when urgent health events occur.',
    research: 'Evaluated ASR latency and failure modes across English and regional speech. Designed an English-first voice workflow powered by Groq Whisper (with local faster-whisper fallback) and isolated safety-critical logic—medication schedules and emergency triggers—inside deterministic FastAPI services while keeping Malayalam/multilingual ASR and medical-document RAG isolated as experimental tracks.',
    architectureDescription: '1. Spoken / Touch Input -> 2. Client Audio Preprocessing (Web Audio API) -> 3. Speech Recognition (Groq Whisper ASR, faster-whisper fallback) -> 4. Deterministic Intent & Safety Classifier -> 5. Emergency Alert Bypass OR Medication Engine / OCME Recall -> 6. Code-Default LLM Failover (Groq qwen/qwen3.8-27b primary -> Gemini gemini-3.6-flash fallback) -> 7. Browser Web Speech API TTS & React UI -> 8. SQLAlchemy Persistence (PostgreSQL / SQLite support) & Caregiver Authorization.',
    architectureSteps: [
      'Spoken or touch input captured via accessible React 19 interface and Web Audio API',
      'Speech-to-text transcription via Groq Whisper ASR (whisper-large-v3-turbo), with local faster-whisper fallback and experimental multilingual support',
      'Deterministic intent and safety classifier isolating emergency phrases from generative LLM prompts',
      'Emergency alert bypass and rule-based medication tracking backed by SQLAlchemy with PostgreSQL/SQLite support',
      'Conversational reasoning routed through the intended default LLM chain: Groq (qwen/qwen3.8-27b) primary with Google Gemini (gemini-3.6-flash) fallback and optional Ollama local fallback',
      'Spoken responses synthesized in the browser via the Web Speech API alongside high-contrast visual confirmation cards',
      'Scoped caregiver access control via user-generated approval codes and revocable read permissions'
    ],
    architectureImage: '/orma-architecture.png',
    engineeringDecisions: [
      {
        title: 'Deterministic Emergency Safety Bypass',
        reasoning: 'Critical emergency keywords ("Help me", "I fell") bypass generative LLM reasoning and route straight to deterministic caregiver notification logic, avoiding hallucination risk and prompt latency.'
      },
      {
        title: 'Configurable Dual-LLM Failover (Groq Default -> Gemini Fallback)',
        reasoning: 'The backend AI manager defaults to Groq (qwen/qwen3.8-27b) as primary and Google Gemini (gemini-3.6-flash) as secondary fallback—overridable via environment configuration in deployment—to maintain availability if a provider errors or rate-limits.'
      },
      {
        title: 'Portable Persistence Layer',
        reasoning: 'Implemented data models using SQLAlchemy with PostgreSQL/SQLite support so local development runs cleanly on SQLite while external deployments can bind PostgreSQL via DATABASE_URL. (Live Render health checks confirm active database responses, while the live production dialect and Render provider overrides remain unverified externally.)'
      }
    ],
    tradeoffs: 'Balancing hands-free voice input against accidental speech misrecognition: medication completion requires explicit touch confirmation on top of voice prompts so misheard audio never logs an unintended dose.',
    lessonsLearned: 'Assistive healthcare tools require hard architectural boundaries between probabilistic LLM generation and deterministic state transitions. Explicit English language conditioning cut WER by 79% (1.02% WER on 7 human recordings), whereas multilingual ASR and medical-document RAG remain explicitly labeled experimental.',
    roadmap: 'Public Beta 1 is deployed on Render (Jun–Aug 2026 release cycle) with live frontend and /api/health endpoint checks passing. Ongoing scope centers on improving experimental Malayalam/multilingual ASR accuracy and hardening document RAG before considering broader non-beta rollout.'
  },
  {
    slug: 'triem',
    title: 'TRIEM',
    tagline: 'Multilingual AI voice assistant for tribal and low-resource languages.',
    status: 'COMPLETED',
    statusColor: 'shipped',
    period: 'Dec 2025 – Apr 2026',
    role: 'Final-Year Engineering & Research Project (IJERT 2026)',
    cardStack: ['IndicConformer', 'IndicTrans2', 'Groq / Gemini 2.5', 'Flask', 'Docker'],
    stack: [
      'Python',
      'PyTorch',
      'Hugging Face',
      'IndicConformer',
      'IndicTrans2',
      'ParlerTTS',
      'Groq (llama-3.1-8b-instant, llama3-70b-8192, mixtral-8x7b-32768)',
      'Gemini (gemini-2.5-flash)',
      'Ollama (llama3, phi3)',
      'Flask',
      'Docker',
      'SQLite'
    ],
    github: 'https://github.com/rzvn6660/Multilingual-AI',
    demo: null,
    docs: 'https://github.com/rzvn6660/Multilingual-AI#readme',
    featured: false,
    coverImage: '/covers/triem-cover.png',
    coverAlt: 'TRIEM low-resource speech-to-speech pipeline combining IndicConformer ASR, IndicTrans2 Santali-English translation, offline SQLite cache, Groq, Gemini 2.5 Flash and Ollama failover, and IndicParler TTS',
    summary: 'Multilingual AI voice assistant for tribal and low-resource languages integrating speech recognition, neural machine translation, LLM integration, and speech synthesis.',
    overview: {
      problem: 'Speakers of low-resource tribal languages such as Santali face barriers accessing digital healthcare and general information due to scarce native speech and reasoning models.',
      solution: 'A Santali speech-to-speech assistant that pivots speech through English for LLM reasoning and pairs an offline-first SQLite FAQ cache with multi-provider failover.',
      implementation: 'Dockerized Flask REST API integrating IndicConformer ASR, IndicTrans2 bidirectional MT, Groq (llama-3.1-8b-instant, llama3-70b-8192, mixtral-8x7b-32768), Gemini (gemini-2.5-flash), Ollama (llama3, phi3), and IndicParler TTS.',
      results: 'Evaluated at 26.32% WER and 9.68% CER on 15 clean Santali ASR samples and 35.75 BLEU across 30 Santali-to-English translation pairs; published in IJERT (August 2026, Paper ID: IJERTV15IS080183).'
    },
    problem: 'Tribal communities face significant barriers accessing digital services and healthcare guidance due to limited language support. Non-technical speakers need an intuitive speech-first interface in native languages such as Santali.',
    research: 'Designed and benchmarked a hybrid intelligence pipeline combining an offline-first SQLite FAQ cache with Groq, Gemini 2.5 Flash, and local Ollama models so common queries resolve locally while open-ended questions fall back across cloud and local LLMs.',
    architectureDescription: '1. Voice Input (Santali) -> 2. ASR Module (IndicConformer) -> 3. Translation Module (IndicTrans2 Santali-to-English) -> 4. SQLite FAQ Cache Lookup -> 5. If cache miss: Intelligence Layer (Groq llama-3.1-8b-instant / llama3-70b-8192 / mixtral-8x7b-32768 -> Gemini gemini-2.5-flash -> Ollama llama3 / phi3) -> 6. Reverse Translation (IndicTrans2 English-to-Santali) -> 7. Output Speech Synthesis (IndicParler TTS).',
    architectureSteps: [
      'Voice Input captured from Santali / tribal speech speakers',
      'Automatic Speech Recognition via AI4Bharat IndicConformer (evaluated at 26.32% WER / 9.68% CER across 15 clean Santali samples)',
      'Santali-to-English neural pivot translation via IndicTrans2 (35.75 BLEU across 30 Santali-to-English translation pairs)',
      'Offline-first SQLite FAQ cache check to serve common answers with minimal latency and zero API dependency',
      'Conditional routing on cache miss to multi-LLM intelligence layer: Groq (llama-3.1-8b-instant, llama3-70b-8192, mixtral-8x7b-32768), Gemini (gemini-2.5-flash), and Ollama local fallback (llama3, phi3)',
      'Reverse translation back to Santali via IndicTrans2',
      'Native speech synthesis returned as audio via IndicParler TTS'
    ],
    architectureImage: '/triem-architecture.png',
    engineeringDecisions: [
      {
        title: 'Hybrid Brain Engine with Offline SQLite Cache',
        reasoning: 'Checks an offline-first SQLite FAQ database before calling external LLMs, reducing latency, conserving API quota, and preserving reliability in low-connectivity environments.'
      },
      {
        title: 'Multi-Provider LLM Failover (Groq -> Gemini -> Ollama)',
        reasoning: 'Implemented hierarchical model routing across Groq models (llama-3.1-8b-instant, llama3-70b-8192, mixtral-8x7b-32768), Google Gemini (gemini-2.5-flash), and local Ollama (llama3, phi3) for resilient conversational generation.'
      }
    ],
    tradeoffs: 'Using English as an intermediate pivot language between Santali ASR and English-capable LLMs can introduce minor semantic drift across double translation, but it unlocks strong general reasoning where native Santali LLMs do not yet exist.',
    lessonsLearned: 'Sequential five-stage voice pipelines (ASR -> MT -> LLM -> MT -> TTS) suffer from compounding latency unless aggressively cached and containerized. Small, clean sample benchmarks (15 ASR clips, 30 translation pairs) provided concrete bottlenecks for optimizing inference.',
    roadmap: 'Completed and published in IJERT (2026) with reproducible Flask + Docker packaging. Future exploration centers on quantized on-device models to reduce cloud latency and hardware requirements.'
  },
  {
    slug: 'medi-fy',
    title: 'Medi-Fy',
    tagline: 'AI-powered medicine label extraction and information assistant.',
    status: 'COMPLETED',
    statusColor: 'shipped',
    period: 'Jun 2024 – Apr 2025',
    role: 'Applied Computer Vision & OCR Project',
    cardStack: ['OpenCV & PIL', 'Pytesseract OCR', 'Regex & FuzzyWuzzy', 'OpenFDA API', 'Gradio'],
    stack: [
      'Python',
      'OpenCV',
      'PIL',
      'Pytesseract OCR',
      'Python Regex',
      'FuzzyWuzzy',
      'CSV',
      'OpenFDA API',
      'Gradio'
    ],
    github: 'https://github.com/rzvn6660/Medi-fy',
    demo: null,
    docs: 'https://github.com/rzvn6660/Medi-fy#readme',
    featured: false,
    coverImage: '/covers/medify-cover.png',
    coverAlt: 'Medi-Fy medicine label extraction workbench showcasing OpenCV and PIL optical preprocessing, Pytesseract OCR, Python Regex and FuzzyWuzzy normalization, and OpenFDA or local CSV lookup',
    summary: 'AI-powered medicine label extraction and information assistant combining OCR, OpenCV, text normalization, and OpenFDA integration.',
    overview: {
      problem: 'Elderly and visually impaired users often struggle to read tiny text on medicine strips and bottles to confirm dosage, usage, and warnings.',
      solution: 'An image-to-guidance assistant that extracts drug names from packaging photos via OCR and retrieves structured dosage and side-effect details.',
      implementation: 'Built in Python with OpenCV (grayscale, CLAHE, adaptive thresholding), PIL, Pytesseract OCR, Python Regex (re) and FuzzyWuzzy matching, OpenFDA API queries, a local CSV fallback dataset, and a Gradio interface.',
      results: 'Demonstrates full label upload, OCR text cleanup, fuzzy brand-to-generic resolution, OpenFDA API retrieval, and offline CSV fallback inside an accessible Gradio workflow.'
    },
    problem: 'Elderly individuals and visually impaired users frequently struggle to read small print on medicine packaging, making essential details like usage instructions, dosage, and side-effect warnings difficult to verify safely.',
    research: 'Evaluated OpenCV preprocessing steps (grayscale conversion, CLAHE contrast enhancement, and Gaussian adaptive thresholding) alongside Pytesseract configurations to improve character clarity on photographed packaging before normalizing noisy text with Python Regex and FuzzyWuzzy.',
    architectureDescription: '1. Medicine Image Upload via Gradio UI -> 2. Image Preprocessing (OpenCV grayscale, CLAHE, adaptive thresholding + PIL conversion) -> 3. OCR Extraction (Pytesseract) -> 4. Text Cleaning & Matching (Python Regex re + FuzzyWuzzy approximate matching & generic mapping) -> 5. Data Retrieval (OpenFDA API primary lookup or local CSV dataset fallback) -> 6. Accessible Formatting in Gradio UI.',
    architectureSteps: [
      'Medicine packaging image uploaded through the interactive Gradio web interface',
      'Image preprocessing with OpenCV (BGR-to-grayscale conversion, CLAHE contrast boost, adaptive Gaussian thresholding) and PIL array conversion',
      'Optical text extraction using Pytesseract OCR (--oem 3 --psm 6)',
      'Rule-based text normalization with Python Regex (re), FuzzyWuzzy approximate matching, and brand-to-generic mapping (e.g., Dolo/Paracetamol -> Acetaminophen)',
      'Structured drug information retrieval via the OpenFDA API (requests), with automatic fallback to a local CSV dataset parsed with csv.DictReader',
      'Formatted dosage, usage, and side-effect summary rendered in the Gradio UI'
    ],
    architectureImage: '/medify-architecture.png',
    engineeringDecisions: [
      {
        title: 'Local CSV Fallback Dataset',
        reasoning: 'Paired the live OpenFDA API lookup with a local CSV fallback table (parsed via Python csv.DictReader) so common medications still resolve cleanly if the external API is unreachable or rate-limited.'
      },
      {
        title: 'Lightweight Regex & FuzzyWuzzy Normalization',
        reasoning: 'Used deterministic Python Regex patterns and FuzzyWuzzy string matching to strip packaging noise and recover minor OCR misspellings without heavyweight NLP dependencies, paired with a Gradio interface for quick upload testing.'
      }
    ],
    tradeoffs: 'Tesseract OCR accuracy drops on curved blisters, glare, or low-contrast ink; CLAHE and adaptive thresholding improve legibility on flat labels at the cost of extra preprocessing tuning per lighting condition.',
    lessonsLearned: 'Strict external drug APIs fail on single-character OCR typos, making explicit regex cleanup, brand-to-generic aliasing, and fuzzy matching essential before querying OpenFDA.',
    roadmap: 'Completed as an interactive notebook and Gradio prototype. Potential next steps include evaluating multimodal vision models on curved or distorted medication packaging.'
  }
];
