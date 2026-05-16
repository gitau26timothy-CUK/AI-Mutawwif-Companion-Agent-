// Shared types for Prototype Simulator
export type DisabilityMode = 'blind' | 'deaf' | 'cognitive' | 'mobility';

export interface ChatMessage {
  id: number;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface ModelStatus {
  asr: boolean;
  llm: boolean;
  ritual: boolean;
  tts: boolean;
  safety: boolean;
}

export interface RitualStep {
  id: number;
  label: string;
  shortLabel: string;
  location: string;
  description: string;
}

export const RITUAL_STEPS: RitualStep[] = [
  { id: 0, label: 'Ihram', shortLabel: 'Ihram', location: 'Miqat', description: 'Enter the sacred state of Ihram at the Miqat boundary.' },
  { id: 1, label: 'Tawaf', shortLabel: 'Tawaf', location: 'Masjid al-Haram', description: 'Circle the Kaaba 7 times counter-clockwise, beginning at the Black Stone.' },
  { id: 2, label: "Sa'i", shortLabel: "Sa'i", location: 'Safa & Marwa', description: 'Walk 7 times between Safa and Marwa hills, commemorating Hagar\'s search for water.' },
  { id: 3, label: 'Mina', shortLabel: 'Mina', location: 'Mina Valley', description: 'Spend the night of 8th Dhul Hijjah in Mina. Rest and prepare for Arafat.' },
  { id: 4, label: 'Arafat', shortLabel: 'Arafat', location: 'Mount Arafat', description: 'The pinnacle of Hajj. Stand in supplication on the plain of Arafat until sunset.' },
  { id: 5, label: 'Muzdalifah', shortLabel: 'Muzdalifah', location: 'Muzdalifah', description: 'Collect 49 pebbles here for the stoning ritual and spend the night under the stars.' },
  { id: 6, label: 'Rami', shortLabel: 'Rami', location: 'Jamarat Bridge', description: 'Stone the three pillars — Jamarat al-Ula, al-Wusta, and al-Aqaba.' },
  { id: 7, label: 'Tahallul', shortLabel: 'Tahallul', location: 'Mina / Haram', description: 'Shave or trim hair to exit Ihram. Hajj is complete. Tawaf al-Ifadah follows.' },
];

// Pre-scripted Q&A per mode
export const QA_FLOWS: Record<DisabilityMode, Array<{q: string; a: string}>> = {
  blind: [
    { q: 'Where am I right now?', a: "You are currently at Masjid al-Haram, approximately 50 meters from the Black Stone at your 2 o'clock direction. The Kaaba is directly ahead. Audio cue: three short vibrations indicate North-facing." },
    { q: 'How many circuits do I have left?', a: "You have completed 4 of 7 Tawaf circuits. Three remain. You are on the correct path — the Hateem wall is to your left. Continue walking. I'll alert you when circuit 5 begins." },
    { q: 'Is it safe to move forward?', a: "Crowd density ahead is moderate — 40%. I recommend moving now. Turn slightly right and walk 20 steps. There is an opening in that direction. Haptic guide: long-short-long pattern." },
    { q: 'What is the dua for Tawaf?', a: 'Bismillahi wallahu akbar, wa lillahil hamd. This is recited as you begin each circuit. Take your time — there is no rush. I will remind you at each starting point.' },
  ],
  deaf: [
    { q: 'Show me the next step', a: '📍 CURRENT: Tawaf (Circuit 3 of 7)\n\n✅ Next Action: Complete circuits 4, 5, 6, 7\n📍 Location: Stay on the marble floor\n⚠️ Alert: High crowd zone detected ahead — consider outer path' },
    { q: 'Am I in the right place?', a: '✅ YES — CONFIRMED LOCATION\n\n📍 Masjid al-Haram — Ground Floor Tawaf Area\n🕌 Kaaba: Directly visible ahead\n⏱️ Time: 14:22 — Zuhr prayer in 38 minutes\n🔄 Next: Complete 4 more circuits' },
    { q: 'Alert my family', a: '📲 FAMILY ALERT SENT\n\n✅ Location shared with: Ahmed (Son)\n📍 Sent: Masjid al-Haram, Circuit 3\n⏱️ At: 14:23 local time\n📳 They will receive your GPS pin. Watch for vibration confirmation.' },
    { q: 'What comes after Tawaf?', a: "📋 AFTER TAWAF:\n\n1️⃣ Pray 2 rak'ah at Maqam Ibrahim\n2️⃣ Drink ZamZam water\n3️⃣ Sa'i at Safa & Marwa (7 laps)\n4️⃣ Proceed to Mina\n\n⏳ Estimated time for Sa'i: 45–60 minutes" },
  ],
  cognitive: [
    { q: 'What do I do next?', a: "Great job! You finished Tawaf. 🎉\n\nNow do this:\n1. Walk to the area called Maqam Ibrahim (I'll guide you)\n2. Pray 2 short prayers there\n3. That's it for now!\n\nTake your time. Press OK when ready." },
    { q: 'I am confused', a: "That is totally okay! Let's start over simply:\n\n✅ You are safe.\n✅ You are at the right place.\n\nRight now you need to do: Sa'i\nThat means: Walk back and forth 7 times.\n\nI will count each walk for you. Ready? Press the button to start Walk 1." },
    { q: 'How many steps left?', a: '📊 YOUR PROGRESS:\n\n✅ Done: Ihram, Tawaf\n▶️ Doing now: Sa\'i (Walk 3 of 7)\n⬜ Still to do: Mina, Arafat, Muzdalifah, Rami, Tahallul\n\n⭐ You are doing GREAT! Only 5 more stages after this.' },
    { q: 'I need to rest', a: "Of course! Rest is important.\n\n🌿 Nearest shaded rest area: 30 meters ahead on the right.\n💧 Water fountain: Same rest area.\n🪑 Seats available: Yes.\n\nI will pause your ritual timer. Tap when you're ready to continue. Take all the time you need." },
  ],
  mobility: [
    { q: 'Is there a wheelchair route?', a: "Yes! ♿ Wheelchair-accessible route active.\n\nThe dedicated Tawaf lane for wheelchair users is on the outer ring (Level 1). It is wider, has smooth flooring, and attendants are stationed every 50 meters.\n\nCurrent crowd on accessible route: Low (15%). Good time to proceed." },
    { q: 'Find me a rest stop', a: "🌿 REST STOP FOUND — 80m ahead\n\n📍 Location: Gate 25 Corridor, Level 1\n🪑 Seating: 12 chairs available\n❄️ Air-conditioned: Yes\n💧 Cold water: Available\n🏥 First Aid: 20m from rest stop\n\nRoute: Straight ahead, turn right at the blue marker." },
    { q: 'Avoid crowds ahead', a: "🚦 REROUTING — Avoiding dense area\n\n❌ Original route: 68% crowd density — not recommended\n✅ Alternative route: +4 minutes but only 22% density\n\nNew route:\n1. Turn right now\n2. Take corridor B-7\n3. Exit at Gate 18\n4. Rejoin main path\n\nHaptic guidance: activated." },
    { q: 'Where is the elevator?', a: "🔼 NEAREST ELEVATOR — 45m away\n\n📍 Location: Between Gate 12 and Gate 13\n✅ Status: Operational\n⬆️ Goes to: Floors 1, 2, 3 (all accessible levels)\n♿ Priority access: Show your blue disability card\n\nTurn left at the next pillar to reach it." },
  ],
};
