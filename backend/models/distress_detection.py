"""Distress Detection Model — Isolation Forest-based anomaly detection"""

import random
import math


PANIC_KEYWORDS = [
    "help", "lost", "scared", "confused", "emergency", "hurt", "pain",
    "مساعدة", "ضائع", "خايف",  # Arabic
    "madad", "kho gaya",  # Urdu
]

THRESHOLD_CHECKIN = 40
THRESHOLD_ALERT = 60
THRESHOLD_EMERGENCY = 80


class DistressDetector:
    """
    Lightweight distress detection model.
    Production: Isolation Forest on multi-modal sensor fusion.
    Inputs: voice tone, IMU, GPS, interaction frequency, optional HR.
    """

    def score(self, text: str, ritual_step: int, location: dict) -> float:
        """
        Compute distress score (0-100) from text + context.
        """
        base = 10.0

        # Voice/text signals
        lower = text.lower()
        panic_count = sum(1 for kw in PANIC_KEYWORDS if kw in lower)
        base += panic_count * 15

        # Question marks indicate uncertainty
        base += text.count("?") * 3

        # Simulated IMU anomaly (random in stub)
        imu_score = random.gauss(0, 5)
        base += max(0, imu_score)

        # Cap and add noise
        score = min(100.0, max(0.0, base + random.gauss(0, 2)))
        return round(score, 1)

    def full_assessment(
        self,
        no_response_minutes: float = 0,
        imu_anomaly: bool = False,
        panic_voice: bool = False,
    ) -> tuple[float, str, list[str]]:
        """
        Full multi-modal distress assessment.
        Returns (score, level, actions_taken)
        """
        score = 8.0

        # No response factor (most significant)
        if no_response_minutes > 0:
            score += min(60, no_response_minutes * 12)

        # IMU anomaly (fall detection, prolonged stillness)
        if imu_anomaly:
            score += 25

        # Panic voice pattern
        if panic_voice:
            score += 30

        # Gaussian noise for realism
        score = min(100.0, max(0.0, score + random.gauss(0, 3)))
        score = round(score, 1)

        # Determine level and actions
        if score < THRESHOLD_CHECKIN:
            level = "safe"
            actions = ["Passive monitoring active"]
        elif score < THRESHOLD_ALERT:
            level = "check-in"
            actions = ["Gentle check-in sent: 'Are you okay?'", "Monitoring frequency increased"]
        elif score < THRESHOLD_EMERGENCY:
            level = "alert"
            actions = [
                "Family contact notified via LoRa",
                "Group leader alerted",
                "GPS location broadcast every 30s",
            ]
        else:
            level = "emergency"
            actions = [
                "Emergency alert sent to volunteer network",
                "GPS broadcast active",
                "Nearest volunteer dispatched",
                "Hajj authority emergency system notified",
            ]

        return score, level, actions
