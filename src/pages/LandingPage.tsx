import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Mic, MapPin, Shield, Heart, Wifi, Zap,
  Eye, EarOff, Brain, Accessibility,
  ArrowRight, Star, ChevronRight
} from 'lucide-react';

const features = [
  {
    icon: <Mic className="h-6 w-6" />,
    title: 'Voice-First Interaction',
    desc: 'Speak in Arabic, Urdu, English, or Indonesian. The companion listens and responds in your language with disability-adapted output.',
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: 'Ritual Navigation',
    desc: 'Tracks your exact position across all 8 Hajj stages. Alerts you when you\'re in the right place at the right time.',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Distress Detection',
    desc: 'Continuously monitors voice tone, movement and location. Silently alerts your family and volunteers if you need help.',
  },
  {
    icon: <Wifi className="h-6 w-6" />,
    title: 'Offline-First Architecture',
    desc: 'Five AI models run entirely on-device. When 2M pilgrims collapse mobile networks, Mutawwif keeps working.',
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: 'Crowd Hotspot Avoidance',
    desc: 'Real-time crowd density maps. Vibrates your wristband when approaching dangerous congestion zones.',
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: '24–48hr Battery',
    desc: 'Covers every Hajj day on a single charge. USB-C fast charging. IP67 water-resistant for wudu and rain.',
  },
];

const modes = [
  {
    icon: <Eye className="h-7 w-7" />,
    label: 'Blind',
    color: 'bg-primary',
    textColor: 'text-primary-foreground',
    desc: 'Spatial audio navigation, detailed position descriptions, haptic turn-by-turn vibration.',
  },
  {
    icon: <EarOff className="h-7 w-7" />,
    label: 'Deaf',
    color: 'bg-accent',
    textColor: 'text-accent-foreground',
    desc: 'Screen-first OLED display, large text, visual progress bars, BLE phone mirroring.',
  },
  {
    icon: <Brain className="h-7 w-7" />,
    label: 'Cognitive',
    color: 'bg-primary',
    textColor: 'text-primary-foreground',
    desc: 'Simple language, icon-based steps, calm pacing, confirmation prompts at each stage.',
  },
  {
    icon: <Accessibility className="h-7 w-7" />,
    label: 'Mobility',
    color: 'bg-accent',
    textColor: 'text-accent-foreground',
    desc: 'Wheelchair-accessible routes, rest point suggestions, crowd-aware path alternatives.',
  },
];

const stats = [
  { value: '2M+', label: 'Pilgrims Served' },
  { value: '5', label: 'On-Device AI Models' },
  { value: '48hr', label: 'Battery Life' },
  { value: '99%', label: 'Target Uptime' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-95" />
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 -translate-y-1/2 translate-x-1/4 z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent/8 translate-y-1/2 -translate-x-1/4 z-0 pointer-events-none" />

        <div className="relative z-10 container px-4 md:px-6 py-20 md:py-28 flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/40 text-accent text-sm font-semibold mb-2">
            <Star className="h-3.5 w-3.5" />
            MEDO Hackathon 2026 — Demo Prototype
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight max-w-3xl text-balance">
            AI Mutawwif
            <span className="block text-accent mt-1">Companion Agent</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl text-pretty">
            A voice-first spiritual guardian that adapts to every disability type — running entirely offline during the world's largest peaceful gathering.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <Link to="/prototype">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold px-8 h-12 text-base">
                Launch Interactive Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/profiles">
              <Button size="lg" variant="ghost" className="border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 h-12 text-base">
                Disability Profiles
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 w-full max-w-2xl">
            {stats.map(s => (
              <div key={s.label} className="flex flex-col items-center p-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/15">
                <span className="text-2xl md:text-3xl font-extrabold text-accent">{s.value}</span>
                <span className="text-xs text-primary-foreground/70 mt-1 font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disability Modes Quick View */}
      <section className="py-14 md:py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-balance">
              Adapts to Every Pilgrim
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
              Four distinct communication modes. One device. Zero compromise on inclusivity.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {modes.map(m => (
              <Card key={m.label} className="h-full hajj-card hover:shadow-hover transition-shadow">
                <CardContent className="flex gap-4 p-5 items-start">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${m.color}`}>
                    <span className={m.textColor}>{m.icon}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-foreground mb-1">{m.label} Mode</h3>
                    <p className="text-sm text-muted-foreground text-pretty">{m.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/profiles">
              <Button variant="outline" className="font-semibold">
                Explore All Profiles
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-14 md:py-20 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-balance">
              Built for the Hardest Conditions on Earth
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
              Mecca during peak Hajj is the ultimate stress test: 2 million people, 50°C heat, zero connectivity. Mutawwif was designed to thrive in exactly this environment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {features.map(f => (
              <Card key={f.title} className="h-full hajj-card hover:shadow-hover transition-shadow">
                <CardContent className="flex gap-4 p-5 items-start">
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {f.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-foreground mb-1">{f.title}</h3>
                    <p className="text-sm text-muted-foreground text-pretty">{f.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Callout */}
      <section className="py-14 md:py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-primary-foreground mb-4 text-balance">
              Five Independent AI Models
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto text-pretty">
              ASR → LLM → Ritual Tracker → TTS, with Distress Detection running in parallel. If one fails, the others continue. Resilience through modularity.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {['ASR', 'Companion LLM', 'Ritual Tracker', 'TTS', 'Distress AI'].map(m => (
                <span key={m} className="px-3 py-1.5 rounded-full bg-primary-foreground/15 border border-primary-foreground/25 text-primary-foreground text-sm font-medium">
                  {m}
                </span>
              ))}
            </div>
            <Link to="/prototype">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold">
                Try the Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <span className="font-bold text-lg">AI Mutawwif</span>
            <p className="text-primary-foreground/60 text-sm mt-1">Restoring independence, dignity and safety to every pilgrim.</p>
          </div>
          <div className="flex gap-4 text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-primary-foreground transition-colors">Home</Link>
            <Link to="/prototype" className="hover:text-primary-foreground transition-colors">Demo</Link>
            <Link to="/profiles" className="hover:text-primary-foreground transition-colors">Profiles</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
