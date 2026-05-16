"""TTS Model Stub — Piper TTS / Coqui TTS (offline, multilingual)"""


class TTSModel:
    """
    Offline TTS model stub. In production, wraps Piper TTS.
    Voice: Warm, clear, gender-neutral. Target latency: <300ms.
    Spatial audio processing applied for Blind mode.
    """

    def __init__(self):
        self.voices = {
            "en": "en_US-amy-medium",
            "ar": "ar-hamdan-medium",
            "ur": "ur-default",
            "id": "id-default",
            "tr": "tr-default",
        }
        self.speech_rate = 1.0  # 1.0 = normal, 0.85 for cognitive mode

    def synthesize(self, text: str, language: str = "en", mode: str = "default") -> bytes:
        """
        Convert text to audio bytes.
        Production: returns WAV audio from Piper TTS.
        Stub: returns empty bytes for demo.
        """
        self.speech_rate = 0.85 if mode == "cognitive" else 1.0
        voice = self.voices.get(language, self.voices["en"])
        # In production: return piper.synthesize(text, voice=voice, speed=self.speech_rate)
        return b""  # Stub

    def apply_spatial_audio(self, audio_bytes: bytes, direction_degrees: float) -> bytes:
        """
        Apply Head-Related Transfer Function (HRTF) to create directional audio.
        Used for Blind mode navigation cues.
        Production: apply binaural HRTF filter at given azimuth angle.
        """
        # In production: return hrtf_processor.process(audio_bytes, azimuth=direction_degrees)
        return audio_bytes  # Stub

    def generate_haptic_cue(self, pattern: str) -> list[int]:
        """Generate vibration motor timing pattern."""
        patterns = {
            "turn-left":   [100, 50, 0, 0],
            "turn-right":  [100, 50, 100, 0],
            "forward":     [100, 50, 100, 50],
            "stop":        [200, 0, 100, 0],
            "arrival":     [100, 50, 100, 50],
            "emergency":   [200, 100, 200, 100],
            "crowd-alert": [100, 30, 100, 30],
        }
        return patterns.get(pattern, [0, 0, 0, 0])
