import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EarOff, Brain, Accessibility, ChevronDown, ChevronUp, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Feature {
  title: string;
  detail: string;
}

interface Profile {
  id: string;
  mode: string;
  icon: React.ReactNode;
  color: string;
  borderColor: string;
  bgColor: string;
  textColor: string;
  tagline: string;
  overview: string;
  adaptations: Feature[];
  hardwareFeatures: string[];
  qaSample: { q: string; a: string };
}

const PROFILES: Profile[] = [
  {
    id: 'blind',
    mode: 'Blind Mode',
    icon: <Eye className="h-6 w-6" />,
    color: 'bg-primary',
    borderColor: 'border-primary/30',
    bgColor: 'bg-primary/5',
    textColor: 'text-primary',
    tagline: 'Audio-First Navigation',
    overview: 'The Blind Mode transforms the AI Mutawwif into a spatial audio compass. Every instruction is delivered through voice with directional cues — no screen required, no dependency on sight. The companion describes your exact position in clock-face notation, distances, and landmark references.',
    adaptations: [
      { title: 'Spatial Audio Navigation', detail: 'Directional audio cues tell you exactly where landmarks are: "Kaaba at 2 o\'clock, 50 meters." The speaker array creates genuine stereo positioning.' },
      { title: 'Clock-Face Position Language', detail: 'All directions use clock positions: 12 o\'clock = directly ahead. Combined with distance in meters. "Black Stone is at 10 o\'clock, 30 meters."' },
      { title: 'Haptic Turn-by-Turn', detail: 'Four vibration motors create directional patterns: single pulse = left, double = right, triple = forward, long = stop. Used in combination with audio.' },
      { title: 'Screen-Off Mode', detail: 'Display powers off to conserve battery. All guidance delivered through audio and haptic. Touch button confirms understanding.' },
      { title: 'Audio Ritual Countdown', detail: 'Tawaf circuit count announced verbally: "Circuit four of seven complete. Three remain. Continue counterclockwise."' },
      { title: 'No Response Fallback', detail: 'If companion detects no movement for 3 minutes, it proactively announces: "Are you still there? I\'m here with you. Press the button if you can hear me."' },
    ],
    hardwareFeatures: ['4-mic far-field voice capture', 'Directional spatial audio speaker', '4-motor haptic array for navigation', 'Screen-off mode (battery saving)', 'Always-listening wake word'],
    qaSample: {
      q: 'Where is the Zamzam well?',
      a: 'ZamZam well is at your 1 o\'clock direction, approximately 80 meters. Walk straight, then turn slightly right at the marble column. Audio cue: two short tones will confirm your arrival. Haptic guide: short-short pattern now active.',
    },
  },
  {
    id: 'deaf',
    mode: 'Deaf Mode',
    icon: <EarOff className="h-6 w-6" />,
    color: 'bg-accent',
    borderColor: 'border-accent/40',
    bgColor: 'bg-accent/5',
    textColor: 'text-accent-foreground',
    tagline: 'Screen-First Visual Guidance',
    overview: 'Deaf Mode makes the OLED display the primary communication channel. All text is enlarged, high-contrast, and structured with bold visual hierarchy. Rich icons replace descriptive language. Status badges confirm every action. The wristband vibrates for all alerts instead of audio chimes.',
    adaptations: [
      { title: 'Large High-Contrast Display', detail: 'Text size increased 40%. White on deep green (#1B4332) provides maximum WCAG contrast ratio for outdoor sunlight readability.' },
      { title: 'Structured Visual Responses', detail: 'All AI responses use bold headers, emoji icons, numbered lists, and confirmation checkmarks. Never long prose paragraphs.' },
      { title: 'Vibration Alert System', detail: 'All audio alerts replaced by haptic patterns. Short buzz = notification. Long buzz = action required. Emergency pattern = SOS (continuous rapid).' },
      { title: 'Visual Ritual Progress Bar', detail: 'Full-screen ritual tracker shows current step with large icons. Tick marks confirm completed stages. Arrow indicates next action.' },
      { title: 'BLE Phone Mirroring', detail: 'Companion pairs with your smartphone via BLE. All display content mirrors to your phone\'s larger screen in real time.' },
      { title: 'Status Confirmation Badges', detail: 'Every action displays a coloured badge: ✅ Confirmed, ⚠️ Attention, 🚨 Alert, 📍 Location. No ambiguous text.' },
    ],
    hardwareFeatures: ['1.3" OLED 128×64 high-contrast display', 'BLE 5.0 phone screen mirroring', 'Haptic motor array (all audio → vibration)', 'Large physical confirmation button', 'LED ring indicator for alerts'],
    qaSample: {
      q: 'SHOW ME THE NEXT STEP',
      a: '📋 NEXT ACTION:\n\n✅ TAWAF COMPLETE — 7/7 circuits done\n\n▶️ NOW: Pray 2 rak\'ah at Maqam Ibrahim\n📍 Location: 20m ahead (look for golden marker)\n⏱️ Time required: ~5 minutes\n\nTap OK when done →',
    },
  },
  {
    id: 'cognitive',
    mode: 'Cognitive Mode',
    icon: <Brain className="h-6 w-6" />,
    color: 'bg-primary',
    borderColor: 'border-primary/30',
    bgColor: 'bg-primary/5',
    textColor: 'text-primary',
    tagline: 'Simple, Calm, Step-by-Step',
    overview: 'Cognitive Mode is designed for pilgrims with neurological conditions, memory impairments, autism spectrum, anxiety, or dementia. The companion uses the simplest possible language, confirms understanding before advancing, never rushes, and provides constant reassurance. Icons replace complex language.',
    adaptations: [
      { title: 'Plain Language Only', detail: 'Maximum sentence length: 10 words. No Islamic technical terms without immediate explanation. "Tawaf means walking around the Kaaba."' },
      { title: 'One Step at a Time', detail: 'Only the immediate next action is shown. No planning ahead. No overwhelming lists. "Press this button when you\'re ready for Step 3."' },
      { title: 'Icon-Based Ritual Checklist', detail: 'Each ritual step shown as a large emoji icon with a simple label. ✅ for completed, ▶️ for current, ⬜ for future. Tap to hear it read aloud.' },
      { title: 'Calm Reassurance Prompts', detail: 'Regular verbal check-ins every 3 minutes: "You\'re doing great. Everything is going well. Take your time." The companion never expresses urgency.' },
      { title: 'Confirmation Before Advancing', detail: '"Did you finish your prayer? Press YES or NO." The ritual only advances after explicit confirmation. Mistakes can be corrected easily.' },
      { title: 'Distress Keyword Detection', detail: 'If pilgrim says "confused", "lost", "scared", or similar words, the companion immediately shifts to grounding mode: "You are safe. I am here. Let\'s start over simply."' },
    ],
    hardwareFeatures: ['Large tactile confirmation button', 'Screen with icon-only ritual display', 'Calm voice (slow speech rate, warm tone)', 'Automatic check-in every 3 minutes', 'Caregiver alert if no response for 5 min'],
    qaSample: {
      q: 'I am confused',
      a: "That's okay! Let's start simple.\n\n✅ You are safe.\n✅ You are in the right place.\n\nYou are doing: Sa'i\nThat means: Walking back and forth.\n\nYou have done 3 walks.\n4 more walks to go!\n\nTake your time. Press OK when ready.",
    },
  },
  {
    id: 'mobility',
    mode: 'Mobility Mode',
    icon: <Accessibility className="h-6 w-6" />,
    color: 'bg-accent',
    borderColor: 'border-accent/40',
    bgColor: 'bg-accent/5',
    textColor: 'text-accent-foreground',
    tagline: 'Accessible Routes, Dignified Journey',
    overview: 'Mobility Mode is built for wheelchair users, those with limited walking ability, elderly pilgrims, and anyone who needs accessible paths. The companion continuously analyses crowd density, surface gradient, and obstacle data to route you through the safest, most accessible passages — with rest points, shade, and facilities flagged throughout.',
    adaptations: [
      { title: 'Wheelchair-Accessible Routing', detail: 'All routes verified against official Haram accessibility maps. Kerb drops, steps, and narrow passages are excluded. Dedicated wheelchair lanes marked.' },
      { title: 'Real-Time Crowd Density', detail: 'IMU and location sensors feed crowd density models. Routes are recalculated when density exceeds 50% to prevent trapping in dense areas.' },
      { title: 'Rest Point Database', detail: 'Companion knows all shaded seating areas, air-conditioned rest zones, water fountains, and first aid points within 200m of your location at all times.' },
      { title: 'No Time Pressure', detail: 'All guidance removes urgency language. No countdowns unless requested. Ritual validity periods are explained calmly, not as deadlines.' },
      { title: 'Gradient & Surface Alerts', detail: 'Warns about ramps steeper than 8%, wet surfaces, and uneven terrain. Suggests alternative paths proactively.' },
      { title: 'Transport Integration', detail: 'Knows Haj transport routes, accessible bus timings, and electric cart service points throughout Mina, Arafat, and Muzdalifah corridors.' },
    ],
    hardwareFeatures: ['GPS-based crowd density overlay', 'Wheelchair mount compatible (IP67)', 'Bluetooth to accessible transport app', 'Long-range LoRa emergency signal', '24hr battery (full Hajj day coverage)'],
    qaSample: {
      q: 'Is there a wheelchair route?',
      a: '♿ YES — Wheelchair Route Active\n\nDedicated Tawaf lane: Outer ring, Level 1\n• Width: 3.5 meters — comfortable\n• Surface: Smooth marble, no kerbs\n• Crowd: 18% — ideal conditions now\n• Attendants: Every 50m\n\nProceed forward 15m then turn left.',
    },
  },
];

function ProfileCard({ profile }: { profile: Profile }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cn('rounded-xl border-2 bg-card transition-all duration-300 overflow-hidden', profile.borderColor, expanded ? 'shadow-hover' : 'shadow-card hover:shadow-hover')}>
      {/* Header */}
      <button
        className="w-full p-5 flex items-start gap-4 text-left"
        onClick={() => setExpanded(v => !v)}
      >
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-primary-foreground', profile.color)}>
          {profile.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-lg text-foreground">{profile.mode}</h3>
            <span className={cn('text-xs font-semibold px-2.5 py-0.5 rounded-full', profile.bgColor, profile.textColor, 'border', profile.borderColor)}>
              {profile.tagline}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1 text-pretty line-clamp-2">{profile.overview}</p>
        </div>
        <div className="shrink-0 mt-1">
          {expanded ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-5 pb-5 space-y-5 border-t border-border pt-4">
          {/* Overview */}
          <p className="text-sm text-muted-foreground text-pretty">{profile.overview}</p>

          {/* Adaptive features */}
          <div>
            <h4 className="font-bold text-sm text-foreground mb-3">Adaptive Communication Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {profile.adaptations.map(a => (
                <div key={a.title} className={cn('p-3 rounded-lg border', profile.bgColor, profile.borderColor)}>
                  <h5 className={cn('font-bold text-sm mb-1', profile.textColor)}>{a.title}</h5>
                  <p className="text-xs text-muted-foreground text-pretty">{a.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hardware */}
          <div>
            <h4 className="font-bold text-sm text-foreground mb-2">Hardware Features Used</h4>
            <ul className="space-y-1">
              {profile.hardwareFeatures.map(f => (
                <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className={cn('h-3.5 w-3.5 shrink-0', profile.textColor)} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Q&A Sample */}
          <div>
            <h4 className="font-bold text-sm text-foreground mb-2">Sample Interaction</h4>
            <div className="space-y-2">
              <div className="flex justify-end">
                <div className="max-w-xs px-3 py-2 rounded-xl rounded-br-sm bg-primary text-primary-foreground text-xs">
                  {profile.qaSample.q}
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-sm px-3 py-2 rounded-xl rounded-bl-sm bg-muted border border-border text-foreground text-xs whitespace-pre-wrap font-mono">
                  {profile.qaSample.a}
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <Link to={`/prototype`}>
            <Button className="w-full bg-primary hover:bg-primary/90 text-sm">
              Try {profile.mode} in Simulator
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ProfilesPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-background py-10">
      <div className="container px-4 md:px-6 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3 text-balance">
            Disability Profiles
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            The AI Mutawwif doesn't just work for everyone — it works <em>differently</em> for everyone. Expand each profile to see exactly how the companion adapts its communication, routing, and alerts.
          </p>
        </div>

        <div className="space-y-4">
          {PROFILES.map(p => (
            <ProfileCard key={p.id} profile={p} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-muted-foreground text-sm mb-4">Ready to experience the adaptation first-hand?</p>
          <Link to="/prototype">
            <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold">
              Launch Interactive Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
