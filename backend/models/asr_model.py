"""ASR Model Stub — Speech Recognition (Whisper-tiny / Vosk)"""

import random


class ASRModel:
    """
    Offline ASR model stub. In production, this wraps Whisper-tiny or Vosk.
    Supports: Arabic, English, Urdu, Indonesian, Turkish
    Target latency: <500ms
    """

    def __init__(self):
        self.languages = ["ar", "en", "ur", "id", "tr"]
        self.confidence_floor = 0.72

    def process(self, audio_or_text: str) -> tuple[str, float]:
        """
        In hackathon mode: text passes through.
        Production: audio bytes → transcribed text + confidence score.
        Returns (transcript, confidence)
        """
        # Simulate slight noise in confidence
        confidence = random.uniform(0.82, 0.98)
        return audio_or_text, confidence

    def detect_language(self, text: str) -> str:
        """Detect language from text (stub)."""
        arabic_chars = sum(1 for c in text if '\u0600' <= c <= '\u06ff')
        if arabic_chars > len(text) * 0.3:
            return "ar"
        return "en"
