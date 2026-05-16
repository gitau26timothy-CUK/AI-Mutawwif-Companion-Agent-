# AI Mutawwif Backend

FastAPI backend for the AI Mutawwif Companion Agent.

## Setup
```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | /chat | AI conversation with disability adaptation |
| GET | /ritual-state | Current ritual step + GPS validation |
| GET | /distress-score | Real-time distress score (0-100) |
| GET | /evaluate | Model evaluation metrics (all 5 models) |
| GET | /health | Health check |

## Dataset Generator
```bash
python dataset_generator.py --output hajj_qa_dataset.json --count 120
```
