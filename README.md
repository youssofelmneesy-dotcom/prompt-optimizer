# Prompt Optimizer

A production-quality AI-powered prompt optimization tool built with React, TypeScript, FastAPI, and Google Gemini.

## Features

- **AI-Powered Optimization** — Analyzes and improves prompts using Gemini AI
- **Quality Scoring** — Overall score (0-100) with breakdown across 5 dimensions
- **Side-by-Side Comparison** — Original vs Optimized prompt with copy/download
- **Improvement Explanations** — Learn what changed and why
- **Prompt Templates** — 10+ ready-to-use templates across categories
- **Local History** — Saves optimizations to localStorage
- **Export Options** — Copy, download as .txt, or export as JSON
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Dark Mode UI** — Modern, professional interface

## Architecture

```
prompt-optimizer/
├── frontend/          # React + TypeScript + Vite + Tailwind
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route pages (Home, Templates, History, About)
│   │   ├── hooks/       # Custom React hooks
│   │   ├── services/    # API calls
│   │   ├── types/       # TypeScript interfaces
│   │   ├── utils/       # Helper functions
│   │   └── data/        # Templates data
│   └── ...
└── backend/           # Python + FastAPI + Gemini
    ├── app/
    │   ├── routes/      # API endpoints
    │   ├── services/    # Gemini integration
    │   ├── schemas/     # Pydantic models
    │   └── utils/       # Prompt builders
    └── ...
```

## Tech Stack

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide React  
**Backend:** Python, FastAPI, Pydantic, Google Generative AI  
**AI:** Google Gemini 2.0 Flash

## Prerequisites

- Node.js 18+
- Python 3.10+
- Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

## Installation

### 1. Clone & Enter Directory

```bash
cd prompt-optimizer
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv

# Activate (macOS/Linux)
source .venv/bin/activate

# Activate (Windows)
# .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit if your backend runs on a different port
```

## Running the Project

### Start Backend

```bash
cd backend
source .venv/bin/activate  # (or .venv\Scripts\activate on Windows)
uvicorn app.main:app --reload --port 8000
```

Backend will be available at `http://localhost:8000`

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend will be available at `http://localhost:5173`

## Environment Variables

### Backend `.env`
| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Your Google Gemini API key |
| `FRONTEND_URL` | Frontend URL for CORS (default: http://localhost:5173) |

### Frontend `.env`
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL (default: http://localhost:8000) |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/optimize` | Optimize a prompt |
| GET | `/api/health` | Health check |

## How the AI Pipeline Works

1. User submits prompt with category and style
2. Backend builds a detailed system prompt for Gemini
3. Gemini analyzes the prompt across 5 dimensions
4. Gemini returns structured JSON with optimized prompt
5. Backend validates JSON against Pydantic schema
6. Frontend displays score, comparison, and improvements

## Pages

- `/` — Main optimizer
- `/templates` — Browse and use prompt templates
- `/history` — View past optimizations
- `/about` — Project information

## Future Improvements

- Light mode toggle
- User authentication & cloud history
- Batch optimization
- Custom optimization rules
- Prompt versioning
- Team collaboration features

## License

MIT
