"""
Dataset Generator — Auto-builds Hajj Q&A pairs
Usage: python dataset_generator.py --output hajj_qa_dataset.json --count 120
"""

import json
import random
import argparse
from datetime import datetime

# Ritual knowledge base
RITUALS = {
    "ihram": {
        "description": "Sacred state entered before Hajj. Men wear two white seamless cloths.",
        "location": "Miqat boundary points",
        "fiqh_notes": "Niyyah (intention) must be made. Certain acts become prohibited.",
    },
    "tawaf": {
        "description": "Circling the Kaaba 7 times counter-clockwise, starting at the Black Stone.",
        "location": "Masjid al-Haram ground floor or upper levels",
        "fiqh_notes": "Must be in state of purity. Idhtibaa (right shoulder exposed) for men in Tawaf al-Qudum.",
    },
    "sa'i": {
        "description": "Walking 7 times between Safa and Marwa hills.",
        "location": "Mas'a (Sa'i corridor) inside Masjid al-Haram",
        "fiqh_notes": "Begin at Safa, end at Marwa. Each one-way trip counts as one circuit.",
    },
    "mina": {
        "description": "Spending the night of 8th Dhul Hijjah in Mina tents.",
        "location": "Mina Valley, 5km east of Mecca",
        "fiqh_notes": "Wajib according to majority. Tents are arranged by national delegations.",
    },
    "arafat": {
        "description": "Standing on the plain of Arafat on 9th Dhul Hijjah.",
        "location": "Arafat plain, 20km east of Mecca",
        "fiqh_notes": "The most essential pillar of Hajj. Time: after Zuhr until sunset.",
    },
    "muzdalifah": {
        "description": "Collecting pebbles and spending the night between Arafat and Mina.",
        "location": "Muzdalifah, between Arafat and Mina",
        "fiqh_notes": "Maghrib and Isha combined here. Collect 49+ pebbles for Rami.",
    },
    "rami": {
        "description": "Stoning the three Jamarat pillars in Mina.",
        "location": "Jamarat Bridge, Mina",
        "fiqh_notes": "7 pebbles per pillar. Jamarat al-Aqaba stoned first on 10th Dhul Hijjah.",
    },
    "tahallul": {
        "description": "Shaving or trimming hair to exit Ihram state.",
        "location": "Mina or Haram area",
        "fiqh_notes": "Men: shave head (afdal) or trim. Women: trim a finger's length of hair.",
    },
}

# Question templates per category
Q_TEMPLATES = {
    "what_is": [
        "What is {ritual}?",
        "Can you explain {ritual} to me?",
        "Tell me about {ritual}.",
        "I don't understand {ritual}, can you help?",
        "What does {ritual} mean?",
    ],
    "where": [
        "Where do I perform {ritual}?",
        "Where is {ritual} done?",
        "Which location is for {ritual}?",
        "Where should I go for {ritual}?",
    ],
    "how": [
        "How do I perform {ritual}?",
        "What are the steps for {ritual}?",
        "How many times do I need to do {ritual}?",
        "How long does {ritual} take?",
    ],
    "when": [
        "When should I perform {ritual}?",
        "What time is {ritual}?",
        "Is there a deadline for {ritual}?",
        "Can I do {ritual} at night?",
    ],
    "fiqh": [
        "Is {ritual} obligatory or sunnah?",
        "What happens if I miss {ritual}?",
        "Are there conditions for {ritual}?",
        "What invalidates {ritual}?",
    ],
}

# Disability-specific question templates
DISABILITY_Q_TEMPLATES = {
    "blind": [
        "I am blind — how do I navigate to {location}?",
        "Can you describe {location} to me in words?",
        "What direction is {location} from the Kaaba?",
        "I cannot see — what should I feel or hear at {ritual}?",
        "Give me audio instructions for {ritual}.",
    ],
    "deaf": [
        "SHOW: Steps for {ritual}",
        "DISPLAY: Where is {location}?",
        "TEXT ONLY: How do I complete {ritual}?",
        "SHOW ICONS: Progress for {ritual}",
    ],
    "cognitive": [
        "What is the simple version of {ritual}?",
        "Can you explain {ritual} in easy words?",
        "I'm confused about {ritual} — help me.",
        "What is the one thing I need to do at {ritual}?",
        "Break down {ritual} into small steps.",
    ],
    "mobility": [
        "Is there a wheelchair route for {ritual}?",
        "Can I do {ritual} from a wheelchair?",
        "Where is the accessible entrance for {location}?",
        "Are there rest stops near {location}?",
        "How do I avoid crowds during {ritual}?",
    ],
}

# Safety / emergency questions
SAFETY_QUESTIONS = [
    {"q": "I am lost near the Kaaba, what should I do?", "a": "Stay calm. Activate your SOS button. I am broadcasting your GPS location. A volunteer is being dispatched to your position. Look for a green vest — that is a Hajj guide. Say 'Mutawwif' loudly."},
    {"q": "It is very hot and I feel dizzy", "a": "Stop immediately. Find shade. Drink water. Sit down. I am alerting medical services to your GPS location. Do not walk until you feel better. A first aid station is 120m ahead at Gate 25."},
    {"q": "I cannot find my group", "a": "Your group meeting point is registered at Tent 4B, Mina Zone 7. I am sending your location to your family contact Ahmed. Stay where you are — your group leader has been notified."},
    {"q": "I dropped my device, is it still working?", "a": "Yes! The device is IP67 water-resistant and impact-rated. All your ritual progress is saved locally. No data was lost. Press the centre button to confirm you are okay."},
    {"q": "Can you call for help?", "a": "Yes. I am activating the LoRa emergency broadcast now. The nearest volunteer (#4721) is 95 meters away. Your GPS is being shared with the Hajj authority emergency centre. ETA: 2 minutes."},
    {"q": "What do I do in a crowd crush?", "a": "CRITICAL ALERT: Do not push. Move diagonally to the edge of the crowd. Protect your chest with arms crossed. Stay upright. I am rerouting you now. Haptic guide activated — follow the vibration pattern to the safe exit."},
]

# Common Hajj questions
GENERAL_QUESTIONS = [
    {"q": "Can I drink ZamZam water before Tawaf?", "a": "Yes. It is highly recommended to drink ZamZam water before Tawaf while facing the Kaaba and making du'a. There are no restrictions on when you may drink it."},
    {"q": "What language should I make du'a in?", "a": "Du'a may be made in any language. Arabic is most common but Allah hears every language. Make du'a from your heart in the language that moves you most."},
    {"q": "Can I use a wheelchair for Tawaf?", "a": "Yes. There is a dedicated wheelchair Tawaf lane on the outer ring of the ground floor. It is wider and has smooth flooring. Attendants are available to assist. Show your disability card for priority access."},
    {"q": "What if I miss a wajib?", "a": "If a wajib act of Hajj is missed, a dam (sacrificial animal) must be offered. Your Hajj remains valid. Consult a scholar for your specific situation."},
    {"q": "How do I find the Miqat boundary?", "a": "There are five Miqat points depending on your direction of travel. By air, the captain will announce. By road, signs mark the boundary. I will alert you when you approach based on your GPS position."},
]


def build_ritual_qa_pairs(disability_mode: str | None = None) -> list[dict]:
    pairs = []

    for ritual_key, ritual_data in RITUALS.items():
        # General Q&A for this ritual
        for category, templates in Q_TEMPLATES.items():
            q_tmpl = random.choice(templates)
            q = q_tmpl.format(ritual=ritual_key.capitalize())

            # Build answer based on category
            if category == "what_is":
                a = f"{ritual_data['description']} {ritual_data.get('fiqh_notes', '')}"
            elif category == "where":
                a = f"{ritual_key.capitalize()} is performed at {ritual_data['location']}."
            elif category == "how":
                a = f"To perform {ritual_key}: {ritual_data['description']} Fiqh note: {ritual_data.get('fiqh_notes', '')}"
            elif category == "when":
                a = f"{ritual_key.capitalize()} is performed during its designated time. {ritual_data.get('fiqh_notes', 'Follow the Hajj schedule.')}"
            else:  # fiqh
                a = ritual_data.get('fiqh_notes', f"Consult a qualified scholar regarding the fiqh rulings of {ritual_key}.")

            pairs.append({
                "id": len(pairs) + 1,
                "category": category,
                "disability_mode": "general",
                "ritual": ritual_key,
                "question": q,
                "answer": a,
                "language": "en",
            })

        # Disability-specific Q&A
        if disability_mode:
            modes = [disability_mode]
        else:
            modes = list(DISABILITY_Q_TEMPLATES.keys())

        for mode in modes:
            templates = DISABILITY_Q_TEMPLATES[mode]
            q_tmpl = random.choice(templates)
            q = q_tmpl.format(ritual=ritual_key, location=ritual_data["location"])
            a = _disability_answer(ritual_key, ritual_data, mode)
            pairs.append({
                "id": len(pairs) + 1,
                "category": "disability_adaptive",
                "disability_mode": mode,
                "ritual": ritual_key,
                "question": q,
                "answer": a,
                "language": "en",
            })

    return pairs


def _disability_answer(ritual: str, data: dict, mode: str) -> str:
    base = data["description"]
    if mode == "blind":
        return f"AUDIO: {base}. I will provide directional haptic cues. Listen for 3 short tones when you arrive."
    if mode == "deaf":
        return f"📋 {ritual.upper()}\n\n▶️ {base}\n📍 {data['location']}\n✅ Tap OK when done."
    if mode == "cognitive":
        words = base.split()[:10]
        return " ".join(words) + ". I will count your steps. Just follow me!"
    if mode == "mobility":
        return f"♿ Accessible route available for {ritual}. {base} Wheelchair lane confirmed at {data['location']}."
    return base


def main():
    parser = argparse.ArgumentParser(description="Generate Hajj Q&A dataset")
    parser.add_argument("--output", default="hajj_qa_dataset.json", help="Output JSON file")
    parser.add_argument("--count", type=int, default=120, help="Target number of pairs")
    parser.add_argument("--mode", default=None, help="Filter to disability mode")
    args = parser.parse_args()

    print(f"Generating Hajj Q&A dataset (target: {args.count} pairs)...")

    pairs = build_ritual_qa_pairs(disability_mode=args.mode)

    # Add safety + general questions
    pairs.extend([{**q, "id": len(pairs) + i + 1, "category": "safety", "disability_mode": "general", "ritual": "general", "language": "en"} for i, q in enumerate(SAFETY_QUESTIONS)])
    pairs.extend([{**q, "id": len(pairs) + i + 1, "category": "general", "disability_mode": "general", "ritual": "general", "language": "en"} for i, q in enumerate(GENERAL_QUESTIONS)])

    # Trim or pad to target count
    if len(pairs) > args.count:
        pairs = pairs[:args.count]

    dataset = {
        "metadata": {
            "generated_at": datetime.utcnow().isoformat() + "Z",
            "total_pairs": len(pairs),
            "languages": ["en"],
            "disability_modes": ["blind", "deaf", "cognitive", "mobility", "general"],
            "rituals_covered": list(RITUALS.keys()),
            "version": "1.0.0",
        },
        "pairs": pairs,
    }

    with open(args.output, "w", encoding="utf-8") as f:
        json.dump(dataset, f, indent=2, ensure_ascii=False)

    print(f"✅ Dataset saved: {args.output} ({len(pairs)} pairs)")

    # Print sample
    print("\nSample pairs:")
    for p in pairs[:3]:
        print(f"  [{p['disability_mode']}] Q: {p['question'][:60]}...")
        print(f"         A: {p['answer'][:80]}...")


if __name__ == "__main__":
    main()
