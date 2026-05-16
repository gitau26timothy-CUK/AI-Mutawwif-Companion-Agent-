"""Ritual Tracker — Finite State Machine for Hajj/Umrah sequence"""

import math

RITUAL_STATES = [
    {
        "id": 0, "label": "Ihram", "location": "Miqat",
        "description": "Enter the sacred state of Ihram at the Miqat boundary.",
        "gps_zone": {"lat": 21.6250, "lon": 39.8800, "radius_km": 5.0},
    },
    {
        "id": 1, "label": "Tawaf", "location": "Masjid al-Haram",
        "description": "Circle the Kaaba 7 times counter-clockwise.",
        "gps_zone": {"lat": 21.4225, "lon": 39.8262, "radius_km": 0.3},
    },
    {
        "id": 2, "label": "Sa'i", "location": "Safa & Marwa",
        "description": "Walk 7 times between Safa and Marwa hills.",
        "gps_zone": {"lat": 21.4240, "lon": 39.8275, "radius_km": 0.2},
    },
    {
        "id": 3, "label": "Mina", "location": "Mina Valley",
        "description": "Spend the night in Mina (8th Dhul Hijjah).",
        "gps_zone": {"lat": 21.4130, "lon": 39.8930, "radius_km": 1.5},
    },
    {
        "id": 4, "label": "Arafat", "location": "Mount Arafat",
        "description": "Stand in supplication at Arafat until sunset.",
        "gps_zone": {"lat": 21.3550, "lon": 39.9840, "radius_km": 2.0},
    },
    {
        "id": 5, "label": "Muzdalifah", "location": "Muzdalifah",
        "description": "Collect pebbles and spend the night.",
        "gps_zone": {"lat": 21.3890, "lon": 39.9340, "radius_km": 1.0},
    },
    {
        "id": 6, "label": "Rami", "location": "Jamarat Bridge",
        "description": "Stone the three pillars.",
        "gps_zone": {"lat": 21.4220, "lon": 39.8730, "radius_km": 0.4},
    },
    {
        "id": 7, "label": "Tahallul", "location": "Mina / Haram",
        "description": "Shave/trim hair to exit Ihram. Hajj complete.",
        "gps_zone": {"lat": 21.4130, "lon": 39.8930, "radius_km": 1.5},
    },
]

ADVANCE_KEYWORDS = [
    "done", "complete", "finished", "next", "advance", "move on",
    "انتهيت", "خلصت", "التالي",  # Arabic
]


class RitualTracker:
    """
    Finite state machine for Hajj/Umrah ritual sequence.
    State persisted in SQLite in production.
    """

    def get_state(self, step: int) -> dict:
        idx = max(0, min(step, len(RITUAL_STATES) - 1))
        return RITUAL_STATES[idx]

    def maybe_advance(self, text: str, current_step: int, location: dict) -> int:
        """Advance step if keywords detected and GPS confirms."""
        lower = text.lower()
        keyword_match = any(k in lower for k in ADVANCE_KEYWORDS)
        gps_ok = self.validate_location(current_step, location.get("lat", 0), location.get("lon", 0))
        if keyword_match and (gps_ok or current_step == 0):
            return min(current_step + 1, len(RITUAL_STATES) - 1)
        return current_step

    def validate_location(self, step: int, lat: float, lon: float) -> bool:
        """Check if provided GPS coords fall within expected ritual zone."""
        state = self.get_state(step)
        zone = state["gps_zone"]
        dist = self._haversine(lat, lon, zone["lat"], zone["lon"])
        return dist <= zone["radius_km"]

    @staticmethod
    def _haversine(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
        R = 6371.0
        phi1, phi2 = math.radians(lat1), math.radians(lat2)
        dphi = math.radians(lat2 - lat1)
        dlambda = math.radians(lon2 - lon1)
        a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
        return R * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
