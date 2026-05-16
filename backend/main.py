"""
AI Mutawwif FastAPI Backend
Endpoints: /chat, /ritual-state, /distress-score, /evaluate
Run: uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Literal
import time
import random
import math
from models.ritual_tracker import RitualTracker
from models.distress_detection import DistressDetector
from models.llm_model import CompanionLLM
from models.asr_model import ASRModel
from models.tts_model import TTSModel

app = FastAPI(
    title="AI Mutawwif Companion Agent API",
    description="Offline-first AI companion for Hajj pilgrims with disabilities",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize model instances
ritual_tracker = RitualTracker()
distress_detector = DistressDetector()
companion_llm = CompanionLLM()
asr_model = ASRModel()
tts_model = TTSModel()


# ─── Request / Response Models ───────────────────────────────────────────────

class ChatRequest(BaseModel):
    message: str
    disability_mode: Literal["blind", "deaf", "cognitive", "mobility"]
    pilgrim_id: Optional[str] = "demo_user"
    ritual_step: Optional[int] = 1
    location: Optional[dict] = {"lat": 21.4225, "lon": 39.8262}


class ChatResponse(BaseModel):
    response: str
    adapted_for: str
    ritual_step: int
    ritual_label: str
    distress_score: float
    haptic_pattern: Optional[str]
    audio_direction: Optional[float]
    latency_ms: float


class RitualStateResponse(BaseModel):
    current_step: int
    step_label: str
    location: str
    description: str
    next_step: Optional[str]
    completion_pct: float
    validated_by_gps: bool


class DistressScoreResponse(BaseModel):
    score: float
    level: str
    actions_taken: list[str]
    sensor_inputs: dict


class EvaluationResponse(BaseModel):
    models: list[dict]
    overall_accuracy: float
    avg_latency_ms: float
    system_uptime_pct: float


# ─── Endpoints ───────────────────────────────────────────────────────────────

@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    """
    Main conversational endpoint. Runs the full ASR → LLM → Ritual → TTS pipeline.
    Returns text response adapted to the selected disability mode.
    """
    start = time.time()

    # Model 1: ASR (text already provided; in device mode this would process audio)
    transcript, confidence = asr_model.process(req.message)
    if confidence < 0.70:
        raise HTTPException(status_code=422, detail="Low ASR confidence. Please repeat.")

    # Model 2: LLM — generate response with disability adaptation
    response_text = companion_llm.generate(
        message=transcript,
        disability_mode=req.disability_mode,
        ritual_step=req.ritual_step,
    )

    # Model 3: Ritual Tracker — validate and advance state
    ritual_state = ritual_tracker.get_state(req.ritual_step)
    new_step = ritual_tracker.maybe_advance(transcript, req.ritual_step, req.location)

    # Model 5: Distress Detection — score this interaction
    distress_score = distress_detector.score(
        text=transcript,
        ritual_step=req.ritual_step,
        location=req.location,
    )

    # Haptic + spatial audio (returned for device rendering)
    haptic = _choose_haptic(req.disability_mode, response_text)
    audio_dir = random.uniform(30, 330) if req.disability_mode == "blind" else None

    latency = (time.time() - start) * 1000

    return ChatResponse(
        response=response_text,
        adapted_for=req.disability_mode,
        ritual_step=new_step,
        ritual_label=ritual_state["label"],
        distress_score=distress_score,
        haptic_pattern=haptic,
        audio_direction=audio_dir,
        latency_ms=round(latency, 1),
    )


@app.get("/ritual-state", response_model=RitualStateResponse)
async def get_ritual_state(step: int = 1, lat: float = 21.4225, lon: float = 39.8262):
    """
    Returns current ritual step details, next step, and GPS validation.
    """
    state = ritual_tracker.get_state(step)
    next_state = ritual_tracker.get_state(step + 1) if step < 7 else None
    gps_valid = ritual_tracker.validate_location(step, lat, lon)

    return RitualStateResponse(
        current_step=step,
        step_label=state["label"],
        location=state["location"],
        description=state["description"],
        next_step=next_state["label"] if next_state else None,
        completion_pct=round((step + 1) / 8 * 100, 1),
        validated_by_gps=gps_valid,
    )


@app.get("/distress-score", response_model=DistressScoreResponse)
async def get_distress_score(
    pilgrim_id: str = "demo_user",
    no_response_minutes: float = 0,
    imu_anomaly: bool = False,
    panic_voice: bool = False,
):
    """
    Returns real-time distress detection score and recommended actions.
    Model 5: Isolation Forest-based anomaly detection simulation.
    """
    score, level, actions = distress_detector.full_assessment(
        no_response_minutes=no_response_minutes,
        imu_anomaly=imu_anomaly,
        panic_voice=panic_voice,
    )

    return DistressScoreResponse(
        score=score,
        level=level,
        actions_taken=actions,
        sensor_inputs={
            "no_response_minutes": no_response_minutes,
            "imu_anomaly": imu_anomaly,
            "panic_voice": panic_voice,
            "voice_confidence": round(random.uniform(0.7, 1.0), 2),
        },
    )


@app.get("/evaluate", response_model=EvaluationResponse)
async def evaluate():
    """
    Returns model evaluation metrics for all five AI models.
    Simulates metrics that would be populated from real evaluation runs.
    """
    # Simulated metrics (replace with real eval pipeline results)
    models = [
        {
            "name": "ASR (Whisper-tiny / Vosk)",
            "accuracy": 92.3,
            "f1_score": 0.912,
            "latency_ms": 420,
            "wer": 0.08,  # Word Error Rate
            "languages_tested": ["ar", "en", "ur", "id", "tr"],
            "status": "operational",
        },
        {
            "name": "Companion LLM (Llama 3.2 1B q4)",
            "accuracy": 87.1,
            "f1_score": 0.854,
            "latency_ms": 680,
            "perplexity": 12.4,
            "hajj_qa_accuracy": 91.2,
            "status": "operational",
        },
        {
            "name": "Ritual Tracker (State Machine)",
            "accuracy": 98.7,
            "f1_score": 0.985,
            "latency_ms": 45,
            "state_errors": 0,
            "gps_validation_accuracy": 97.4,
            "status": "operational",
        },
        {
            "name": "TTS (Piper TTS)",
            "accuracy": 96.2,
            "f1_score": 0.951,
            "latency_ms": 280,
            "mos_score": 4.1,  # Mean Opinion Score (1-5)
            "languages_supported": 8,
            "status": "operational",
        },
        {
            "name": "Distress Detector (Isolation Forest)",
            "accuracy": 83.5,
            "f1_score": 0.802,
            "latency_ms": 120,
            "false_positive_rate": 0.07,
            "recall_at_threshold_80": 0.91,
            "status": "operational",
        },
    ]

    avg_accuracy = sum(m["accuracy"] for m in models) / len(models)
    avg_latency = sum(m["latency_ms"] for m in models) / len(models)

    return EvaluationResponse(
        models=models,
        overall_accuracy=round(avg_accuracy, 2),
        avg_latency_ms=round(avg_latency, 1),
        system_uptime_pct=99.2,
    )


@app.get("/health")
async def health():
    return {"status": "ok", "version": "1.0.0", "offline_capable": True}


# ─── Helpers ─────────────────────────────────────────────────────────────────

def _choose_haptic(mode: str, response: str) -> Optional[str]:
    """Pick an appropriate haptic pattern based on mode and response content."""
    if mode in ("blind", "mobility"):
        keywords = response.lower()
        if "left" in keywords:
            return "turn-left"
        if "right" in keywords:
            return "turn-right"
        if "forward" in keywords or "ahead" in keywords:
            return "forward"
        if "stop" in keywords or "wait" in keywords:
            return "stop"
        if "arrived" in keywords or "reached" in keywords:
            return "arrival"
    return None
