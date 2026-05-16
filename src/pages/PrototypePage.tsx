import { useState, useCallback, useRef, useEffect } from 'react';
import { Eye, EarOff, Brain, Accessibility, Send, Mic, MicOff, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import ModelIndicators from '@/components/simulator/ModelIndicators';
import RitualTracker from '@/components/simulator/RitualTracker';
import DistressMeter from '@/components/simulator/DistressMeter';
import HapticVisualizer from '@/components/simulator/HapticVisualizer';
import SpatialAudioViz from '@/components/simulator/SpatialAudioViz';
import HotspotMap from '@/components/simulator/HotspotMap';
import EvalDashboard from '@/components/simulator/EvalDashboard';
import type { DisabilityMode, ChatMessage, ModelStatus } from '@/types/simulator';
import { QA_FLOWS, RITUAL_STEPS } from '@/types/simulator';

const MODES: { id: DisabilityMode; label: string; icon: React.ReactNode; desc: string; color: string }[] = [
  { id: 'blind', label: 'Blind', icon: <Eye className="h-6 w-6" />, desc: 'Spatial audio + haptic navigation', color: 'bg-primary' },
  { id: 'deaf', label: 'Deaf', icon: <EarOff className="h-6 w-6" />, desc: 'Screen-first + large text display', color: 'bg-accent' },
  { id: 'cognitive', label: 'Cognitive', icon: <Brain className="h-6 w-6" />, desc: 'Simplified language + icon steps', color: 'bg-primary' },
  { id: 'mobility', label: 'Mobility', icon: <Accessibility className="h-6 w-6" />, desc: 'Accessible routes + crowd avoidance', color: 'bg-accent' },
];

const HAPTIC_PATTERNS = ['turn-left', 'turn-right', 'forward', 'stop', 'arrival', 'crowd-alert'];
const AUDIO_DIRECTIONS = [30, 60, 90, 120, 150, 180, 210, 240, 300];
const USER_POSITIONS = [
  { x: 55, y: 38 }, { x: 30, y: 60 }, { x: 60, y: 50 }, { x: 25, y: 65 },
  { x: 70, y: 30 }, { x: 45, y: 55 }, { x: 20, y: 62 }, // near jamarat → triggers alert
];

function getInitialStatus(): ModelStatus {
  return { asr: false, llm: false, ritual: true, tts: false, safety: true };
}

export default function PrototypePage() {
  const [mode, setMode] = useState<DisabilityMode | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeModel, setActiveModel] = useState<string | null>(null);
  const [modelStatus, setModelStatus] = useState<ModelStatus>(getInitialStatus());
  const [ritualStep, setRitualStep] = useState(1);
  const [distressScore, setDistressScore] = useState(12);
  const [hapticPattern, setHapticPattern] = useState<string | null>(null);
  const [audioDirection, setAudioDirection] = useState(60);
  const [showEval, setShowEval] = useState(false);
  const [userPos, setUserPos] = useState({ x: 55, y: 38 });
  const [posIdx, setPosIdx] = useState(0);
  const [simMicOn, setSimMicOn] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const processingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Move user position every few seconds for map demo
  useEffect(() => {
    if (!mode) return;
    const t = setInterval(() => {
      setPosIdx(prev => {
        const next = (prev + 1) % USER_POSITIONS.length;
        setUserPos(USER_POSITIONS[next]);
        return next;
      });
    }, 6000);
    return () => clearInterval(t);
  }, [mode]);

  const handleAlert = useCallback((zone: { label: string; density: number }) => {
    setDistressScore(d => Math.min(100, d + 25));
    setHapticPattern('crowd-alert');
    addAiMessage(`⚡ CROWD ALERT: Approaching ${zone.label} — ${zone.density}% density detected. Wristband vibrating. Rerouting...`);
    setTimeout(() => setHapticPattern('turn-right'), 1500);
    setTimeout(() => setHapticPattern(null), 4000);
  }, []); // eslint-disable-line

  function addAiMessage(text: string) {
    const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { id: Date.now(), sender: 'ai', text, timestamp: ts }]);
  }

  function selectMode(m: DisabilityMode) {
    setMode(m);
    setMessages([]);
    setRitualStep(1);
    setDistressScore(12);
    setHapticPattern(null);
    setModelStatus(getInitialStatus());
    const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const welcomeMap: Record<DisabilityMode, string> = {
      blind: "Bismillah. I am your AI Mutawwif companion, active in Blind Mode. Spatial audio and haptic navigation are enabled. You are currently at Masjid al-Haram, Tawaf area. Ask me anything — I'll respond with directional audio and vibration patterns.",
      deaf: "✅ DEAF MODE ACTIVE\n\n📱 All guidance displayed on screen. Large text enabled. Vibration alerts ready.\n📍 Current Location: Masjid al-Haram\n▶️ Current Ritual: Tawaf (Circuit 2 of 7)\n\nType your question below.",
      cognitive: "Hello! I am your Hajj companion.\n\n✅ You are safe.\n✅ You are in the right place.\n\nRight now you are doing: Tawaf\nThat means: Walking around the Kaaba.\n\nWhen you're ready, type a question or press one of the quick buttons!",
      mobility: "Welcome. Mobility Mode is active. Wheelchair-accessible routing is on. Crowd density monitoring enabled. Current location: Masjid al-Haram — accessible entrance confirmed. Speak or type your question.",
    };
    setTimeout(() => {
      setMessages([{ id: 1, sender: 'ai', text: welcomeMap[m], timestamp: ts }]);
    }, 400);
  }

  async function runPipeline(text: string) {
    if (isProcessing) return;
    setIsProcessing(true);
    const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text, timestamp: ts }]);
    setInput('');

    const pipeline = [
      { key: 'asr', delay: 0, duration: 500 },
      { key: 'llm', delay: 500, duration: 800 },
      { key: 'ritual', delay: 1300, duration: 400 },
      { key: 'tts', delay: 1700, duration: 400 },
    ];

    pipeline.forEach(({ key, delay, duration }) => {
      processingTimer.current = setTimeout(() => {
        setActiveModel(key);
        setModelStatus(prev => ({ ...prev, [key as keyof ModelStatus]: true }));
        setTimeout(() => setActiveModel(null), duration);
      }, delay);
    });

    await new Promise(r => setTimeout(r, 2200));

    // Match Q&A or generic
    const flows = mode ? QA_FLOWS[mode] : [];
    const lower = text.toLowerCase();
    const match = flows.find(qa =>
      qa.q.toLowerCase().split(' ').some(w => w.length > 3 && lower.includes(w))
    );
    const aiText = match ? match.a : generateGenericResponse(text, mode!);

    setMessages(prev => [...prev, { id: Date.now(), sender: 'ai', text: aiText, timestamp: ts }]);

    // Side-effects per mode
    if (mode === 'blind') {
      const idx = Math.floor(Math.random() * AUDIO_DIRECTIONS.length);
      setAudioDirection(AUDIO_DIRECTIONS[idx]);
      const pIdx = Math.floor(Math.random() * 3);
      setHapticPattern(HAPTIC_PATTERNS[pIdx]);
      setTimeout(() => setHapticPattern(null), 3000);
    } else if (mode === 'mobility') {
      setHapticPattern('forward');
      setTimeout(() => setHapticPattern(null), 2500);
    }

    // Ritual auto-advance on certain keywords
    if (lower.includes('next') || lower.includes('done') || lower.includes('complete') || lower.includes('finish')) {
      if (ritualStep < RITUAL_STEPS.length - 1) {
        setTimeout(() => setRitualStep(prev => Math.min(prev + 1, RITUAL_STEPS.length - 1)), 800);
      }
    }

    // Vary distress based on keywords
    if (lower.includes('lost') || lower.includes('help') || lower.includes('scared') || lower.includes('confused')) {
      setDistressScore(d => Math.min(100, d + 18));
    } else {
      setDistressScore(d => Math.max(8, d - 5));
    }

    setIsProcessing(false);
    setActiveModel(null);
  }

  function handleSend() {
    if (!input.trim() || !mode) return;
    runPipeline(input.trim());
  }

  function handleQuickQ(q: string) {
    if (!mode) return;
    runPipeline(q);
  }

  function simulateDistress() {
    setDistressScore(85);
    setHapticPattern('emergency');
    addAiMessage('🚨 DISTRESS DETECTED — No response for 5 minutes + panic voice pattern detected.\n\nActions taken:\n• Family contact (Ahmed) notified via LoRa\n• Nearest volunteer dispatched: Volunteer #4721 (120m away)\n• GPS broadcast: Active\n• Emergency services alerted');
    setTimeout(() => { setDistressScore(45); setHapticPattern(null); }, 6000);
  }

  const currentMode = MODES.find(m => m.id === mode);
  const isDeaf = mode === 'deaf';
  const isBlind = mode === 'blind';
  const isCognitive = mode === 'cognitive';
  const alertLevel = distressScore >= 80 ? 'emergency' : distressScore >= 60 ? 'warn' : distressScore >= 40 ? 'gentle' : 'none';

  if (!mode) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-background flex flex-col items-center justify-center px-4 py-12">
        <div className="text-center mb-8 max-w-lg">
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3 text-balance">
            Select Your Disability Mode
          </h1>
          <p className="text-muted-foreground text-pretty">
            The AI Mutawwif adapts entirely to your needs. Choose a profile to begin the interactive simulation.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
          {MODES.map(m => (
            <button
              key={m.id}
              onClick={() => selectMode(m.id)}
              className="group p-5 rounded-xl border-2 border-border bg-card hover:border-primary hover:shadow-hover transition-all text-left"
            >
              <div className="flex items-start gap-4">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-primary-foreground', m.color)}>
                  {m.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{m.label} Mode</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{m.desc}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('min-h-[calc(100vh-64px)] bg-background', isDeaf && 'text-lg')}>
      <div className="container px-3 md:px-6 py-4 max-w-7xl mx-auto">
        {/* Mode header */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center text-primary-foreground shrink-0', currentMode!.color)}>
            {currentMode!.icon}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className={cn('font-extrabold text-foreground leading-tight', isDeaf ? 'text-xl' : 'text-lg')}>
              {currentMode!.label} Mode — Active
            </h2>
            <p className="text-xs text-muted-foreground">{currentMode!.desc}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setMode(null)}
              className="text-xs gap-1 h-8"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Switch Mode
            </Button>
          </div>
        </div>

        {/* Model indicators */}
        <div className="mb-4">
          <ModelIndicators status={modelStatus} activeModel={activeModel} />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Left column: Chat */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <Card className="h-full hajj-card flex flex-col">
              <CardHeader className="py-3 px-4 border-b border-border shrink-0">
                <CardTitle className={cn('flex items-center gap-2', isDeaf ? 'text-base' : 'text-sm')}>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  AI Companion
                  {isBlind && <span className="ml-auto text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">Spatial Audio Active</span>}
                  {isDeaf && <span className="ml-auto text-[10px] bg-accent/20 text-accent-foreground px-2 py-0.5 rounded-full font-semibold">Screen Mode</span>}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 max-h-72 md:max-h-80">
                  {messages.map(msg => (
                    <div key={msg.id} className={cn('flex flex-col', msg.sender === 'user' ? 'items-end' : 'items-start')}>
                      <div
                        className={cn(
                          'max-w-[85%] px-3 py-2 rounded-xl text-sm whitespace-pre-wrap',
                          isDeaf ? 'text-base' : 'text-sm',
                          isCognitive && msg.sender === 'ai' ? 'text-base' : '',
                          msg.sender === 'user'
                            ? 'bg-primary text-primary-foreground rounded-br-sm'
                            : 'bg-muted text-foreground rounded-bl-sm border border-border'
                        )}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-muted-foreground mt-0.5 px-1">{msg.timestamp}</span>
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="flex items-start">
                      <div className="bg-muted border border-border rounded-xl rounded-bl-sm px-4 py-2.5">
                        <div className="flex gap-1 items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
                          <span className="text-xs text-muted-foreground ml-2">Processing…</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Quick questions */}
                <div className="px-3 pb-2 shrink-0">
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {mode && QA_FLOWS[mode].map(qa => (
                      <button
                        key={qa.q}
                        onClick={() => handleQuickQ(qa.q)}
                        disabled={isProcessing}
                        className="shrink-0 text-[10px] px-2.5 py-1.5 bg-muted border border-border rounded-full hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors disabled:opacity-50 whitespace-nowrap font-medium"
                      >
                        {qa.q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input */}
                <div className="px-3 pb-3 shrink-0 border-t border-border pt-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSimMicOn(v => !v)}
                      className={cn(
                        'shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-colors border',
                        simMicOn ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted border-border text-muted-foreground hover:bg-primary/10 hover:text-primary'
                      )}
                      title={simMicOn ? 'Mic On (simulated)' : 'Mic Off'}
                    >
                      {simMicOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                    </button>
                    <input
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder={isDeaf ? 'TYPE YOUR QUESTION HERE...' : isCognitive ? 'Ask me anything...' : 'Ask your companion...'}
                      disabled={isProcessing}
                      className={cn(
                        'flex-1 min-w-0 bg-muted border border-border rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-muted-foreground disabled:opacity-50',
                        isDeaf ? 'text-base h-10 uppercase' : 'text-sm h-9'
                      )}
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim() || isProcessing}
                      size="sm"
                      className="h-9 bg-primary hover:bg-primary/90 px-3 shrink-0"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hotspot Map */}
            <Card className="hajj-card">
              <CardContent className="p-4">
                <HotspotMap onAlert={handleAlert} userPosition={userPos} />
              </CardContent>
            </Card>
          </div>

          {/* Right column: status panels */}
          <div className="flex flex-col gap-3">
            {/* Ritual Tracker */}
            <Card className="hajj-card">
              <CardContent className="p-4">
                <RitualTracker currentStep={ritualStep} />
                <div className="flex gap-2 mt-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-xs h-7"
                    onClick={() => setRitualStep(s => Math.max(0, s - 1))}
                    disabled={ritualStep === 0}
                  >
                    ← Prev
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 text-xs h-7 bg-primary hover:bg-primary/90"
                    onClick={() => setRitualStep(s => Math.min(RITUAL_STEPS.length - 1, s + 1))}
                    disabled={ritualStep === RITUAL_STEPS.length - 1}
                  >
                    Next →
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Distress Meter */}
            <Card className="hajj-card">
              <CardContent className="p-4 space-y-3">
                <DistressMeter score={distressScore} isActive={distressScore >= 80} />
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-xs h-7 border-destructive/40 text-destructive hover:bg-destructive/10"
                  onClick={simulateDistress}
                >
                  Simulate Distress Event
                </Button>
              </CardContent>
            </Card>

            {/* Haptic + mode-specific */}
            <Card className="hajj-card">
              <CardContent className="p-4 space-y-3">
                <HapticVisualizer pattern={hapticPattern} alertType={alertLevel} />
                {/* Quick haptic test */}
                <div className="flex flex-wrap gap-1">
                  {['turn-left', 'forward', 'arrival'].map(p => (
                    <button
                      key={p}
                      onClick={() => { setHapticPattern(p); setTimeout(() => setHapticPattern(null), 2000); }}
                      className="text-[9px] px-2 py-1 bg-muted border border-border rounded-full hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors font-medium capitalize"
                    >
                      {p.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Spatial audio for blind mode */}
            {isBlind && (
              <Card className="hajj-card">
                <CardContent className="p-4">
                  <SpatialAudioViz direction={audioDirection} />
                </CardContent>
              </Card>
            )}

            {/* Eval dashboard toggle */}
            <Card className="hajj-card">
              <CardContent className="p-3">
                <button
                  className="w-full flex items-center justify-between text-sm font-bold text-foreground"
                  onClick={() => setShowEval(v => !v)}
                >
                  <span>Model Evaluation</span>
                  {showEval ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {showEval && (
                  <div className="mt-3">
                    <EvalDashboard />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs: Architecture overview */}
        <div className="mt-6">
          <Tabs defaultValue="pipeline">
            <TabsList className="w-full md:w-auto">
              <TabsTrigger value="pipeline" className="text-xs">AI Pipeline</TabsTrigger>
              <TabsTrigger value="hardware" className="text-xs">Hardware</TabsTrigger>
              <TabsTrigger value="backend" className="text-xs">Backend API</TabsTrigger>
            </TabsList>
            <TabsContent value="pipeline">
              <Card className="hajj-card mt-2">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {[
                      { name: 'ASR', note: 'Whisper-tiny / Vosk — <500ms' },
                      { name: 'LLM', note: 'Llama 3.2 1B quantized' },
                      { name: 'Ritual', note: 'State machine — <45ms' },
                      { name: 'TTS', note: 'Piper TTS — <300ms' },
                    ].map((m, i, arr) => (
                      <div key={m.name} className="flex items-center gap-2">
                        <div className="px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-lg text-center min-w-0">
                          <span className="font-bold text-primary block">{m.name}</span>
                          <span className="text-[9px] text-muted-foreground">{m.note}</span>
                        </div>
                        {i < arr.length - 1 && <span className="text-muted-foreground font-bold text-lg">→</span>}
                      </div>
                    ))}
                    <div className="flex items-center gap-2 ml-4">
                      <span className="text-muted-foreground text-[10px] italic">‖ parallel ‖</span>
                      <div className="px-3 py-1.5 bg-destructive/10 border border-destructive/30 rounded-lg text-center">
                        <span className="font-bold text-destructive block text-xs">Safety AI</span>
                        <span className="text-[9px] text-muted-foreground">Distress monitor</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-3">All five models run on-device. No internet required. Safety AI runs continuously in parallel with the main pipeline.</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="hardware">
              <Card className="hajj-card mt-2">
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                    {[
                      { label: 'Form Factor', value: 'Lanyard Puck 60mm × 20mm' },
                      { label: 'Battery', value: '3000mAh · 24–48hr runtime' },
                      { label: 'Connectivity', value: 'LoRa + BLE 5.0 + 4G' },
                      { label: 'Display', value: '1.3" OLED 128×64px' },
                      { label: 'Sensors', value: 'GPS/GNSS + 9-axis IMU' },
                      { label: 'Protection', value: 'IP67 water-resistant' },
                    ].map(item => (
                      <div key={item.label} className="p-2.5 bg-muted rounded-lg border border-border">
                        <span className="block text-[10px] text-muted-foreground font-semibold uppercase tracking-wide">{item.label}</span>
                        <span className="font-bold text-foreground text-xs">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="backend">
              <Card className="hajj-card mt-2">
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground mb-3">FastAPI backend with four endpoints (see <code className="bg-muted px-1 rounded">backend/main.py</code>):</p>
                  <div className="space-y-2">
                    {[
                      { method: 'POST', path: '/chat', desc: 'Send message, get AI response with disability adaptation' },
                      { method: 'GET', path: '/ritual-state', desc: 'Current ritual step, next step, completion percentage' },
                      { method: 'GET', path: '/distress-score', desc: 'Real-time distress score 0–100 with alert thresholds' },
                      { method: 'GET', path: '/evaluate', desc: 'Model metrics: accuracy, latency, F1 score for all 5 models' },
                    ].map(ep => (
                      <div key={ep.path} className="flex items-start gap-2 text-xs">
                        <span className={cn(
                          'shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold',
                          ep.method === 'POST' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        )}>{ep.method}</span>
                        <code className="shrink-0 bg-muted px-1.5 py-0.5 rounded text-primary font-mono">{ep.path}</code>
                        <span className="text-muted-foreground">{ep.desc}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

// Generic fallback responses per mode
function generateGenericResponse(input: string, mode: DisabilityMode): string {
  const responses: Record<DisabilityMode, string[]> = {
    blind: [
      "I'm processing your request. Spatial audio cue: three short tones — continue forward. I'll guide you step by step.",
      "Understood. You are currently in a safe zone. Haptic navigation active — follow the vibration pattern.",
      "Your ritual status is on track. The next landmark is 40 meters ahead at your 11 o'clock direction. Proceed carefully.",
    ],
    deaf: [
      "✅ REQUEST RECEIVED\n\n📍 Processing your question...\n💬 Your companion is thinking...",
      "📋 RESPONSE:\n\nYou are on track with your Hajj rituals. No immediate action required. Tap NEXT when ready.",
      "⚠️ NOTE:\n\nCurrent area: Moderate density. Recommend staying in current position for 5 minutes then proceeding.",
    ],
    cognitive: [
      "I heard you! Let me help. \n\nYou are doing great so far! \n\nPressing the button below will show your next step.",
      "Good question! Here is the answer in simple steps:\n1. Stay where you are.\n2. Wait for the crowd to ease.\n3. Then walk slowly forward.\n\nI'll count with you!",
      "That's okay! Let's figure it out together. Can you see the green light on your device? Follow it. I am right here with you.",
    ],
    mobility: [
      "♿ Accessibility update: Your current path has a 12cm kerb drop in 15 meters. Recommend the left corridor — fully flat and accessible.",
      "Rest zone located. 65 meters ahead on your right. Accessible seating, shade, and cold water available. Estimated travel time: 3 minutes at your pace.",
      "Route recalculated. New path avoids the 18% gradient slope. Estimated time to destination: 8 minutes. Current crowd on alternate route: 20%.",
    ],
  };
  const arr = responses[mode];
  return arr[Math.floor(Math.random() * arr.length)];
}
