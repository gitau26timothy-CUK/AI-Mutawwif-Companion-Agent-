import { useState, useRef, useEffect } from 'react';
import { AlertTriangle, MapPin, Flame, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HotspotZone {
  id: string;
  label: string;
  x: number; // percent
  y: number;
  risk: 'high' | 'medium' | 'low';
  density: number; // percent
  advice: string;
}

const HOTSPOTS: HotspotZone[] = [
  { id: 'jamarat', label: 'Jamarat Bridge', x: 22, y: 62, risk: 'high', density: 92, advice: 'Use lower deck. Go early (before 8am) or after Maghrib.' },
  { id: 'kaaba', label: 'Kaaba Inner Ring', x: 55, y: 38, risk: 'high', density: 85, advice: 'Stay outer Tawaf lanes. Wheelchair lane available at Level 1.' },
  { id: 'safa', label: 'Safa Gate', x: 62, y: 55, risk: 'medium', density: 60, advice: 'Moderate crowd. Move steadily. Rest areas available at Marwa end.' },
  { id: 'mina-exit', label: "Mina Exit Road", x: 35, y: 75, risk: 'medium', density: 55, advice: 'Use transport service. Walking route adds 30 min but less crowded.' },
  { id: 'zamzam', label: 'ZamZam Fountain', x: 58, y: 45, risk: 'low', density: 30, advice: 'Normal flow. Best visited after Fajr prayer.' },
  { id: 'arafat', label: 'Arafat Plain', x: 75, y: 28, risk: 'low', density: 20, advice: 'Open space. Manageable density. Stay with your group.' },
];

const RISK_COLORS = {
  high: { dot: 'bg-destructive', border: 'border-red-400', bg: 'bg-red-50', text: 'text-destructive', badge: 'bg-red-100 text-red-700' },
  medium: { dot: 'bg-warning', border: 'border-yellow-400', bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-yellow-100 text-yellow-700' },
  low: { dot: 'bg-success', border: 'border-green-400', bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-700' },
};

interface Props {
  onAlert: (zone: HotspotZone) => void;
  userPosition: { x: number; y: number };
}

export default function HotspotMap({ onAlert, userPosition }: Props) {
  const [selected, setSelected] = useState<HotspotZone | null>(null);
  const [proximityAlert, setProximityAlert] = useState<HotspotZone | null>(null);
  const prevAlertRef = useRef<string | null>(null);

  // Check proximity to high-risk zones
  useEffect(() => {
    const THRESHOLD = 12; // percent radius
    const nearby = HOTSPOTS.find(h => {
      if (h.risk !== 'high') return false;
      const dist = Math.sqrt((h.x - userPosition.x) ** 2 + (h.y - userPosition.y) ** 2);
      return dist < THRESHOLD;
    });
    if (nearby && nearby.id !== prevAlertRef.current) {
      prevAlertRef.current = nearby.id;
      setProximityAlert(nearby);
      onAlert(nearby);
      setTimeout(() => setProximityAlert(null), 5000);
    }
  }, [userPosition, onAlert]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-1">
          <MapPin className="h-4 w-4 text-primary" />
          Crowd Hotspot Map
        </h3>
        <div className="flex gap-2 ml-auto">
          {(['high', 'medium', 'low'] as const).map(r => (
            <span key={r} className={cn('text-[10px] px-2 py-0.5 rounded-full font-semibold', RISK_COLORS[r].badge)}>
              {r === 'high' ? '🔴 High' : r === 'medium' ? '🟡 Med' : '🟢 Low'}
            </span>
          ))}
        </div>
      </div>

      {/* Proximity alert banner */}
      {proximityAlert && (
        <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-300 rounded-lg band-alert">
          <AlertTriangle className="h-4 w-4 text-destructive shrink-0" />
          <p className="text-xs font-bold text-destructive">
            ⚡ Approaching {proximityAlert.label} — {proximityAlert.density}% density! Wristband alert sent.
          </p>
        </div>
      )}

      {/* Map area */}
      <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-green-50 via-amber-50 to-green-100 rounded-xl border border-border overflow-hidden">
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(hsl(150 43% 18% / 0.15) 1px, transparent 1px), linear-gradient(90deg, hsl(150 43% 18% / 0.15) 1px, transparent 1px)', backgroundSize: '25% 25%' }}
        />

        {/* Kaaba icon at center-ish */}
        <div className="absolute" style={{ left: '52%', top: '33%', transform: 'translate(-50%,-50%)' }}>
          <div className="w-8 h-8 bg-primary/80 rounded rotate-45 flex items-center justify-center shadow-lg">
            <span className="text-primary-foreground text-[8px] font-bold -rotate-45">🕋</span>
          </div>
        </div>

        {/* User position */}
        <div
          className="absolute w-4 h-4 z-20 transition-all duration-500"
          style={{ left: `${userPosition.x}%`, top: `${userPosition.y}%`, transform: 'translate(-50%,-50%)' }}
        >
          <div className="w-4 h-4 rounded-full bg-accent border-2 border-white shadow-lg" />
          <div className="absolute inset-0 rounded-full border-2 border-accent/60 ripple" />
        </div>

        {/* Hotspot markers */}
        {HOTSPOTS.map(zone => (
          <button
            key={zone.id}
            className="absolute z-10 group"
            style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: 'translate(-50%,-50%)' }}
            onClick={() => setSelected(selected?.id === zone.id ? null : zone)}
          >
            {/* Pulsing ring for high risk */}
            {zone.risk === 'high' && (
              <div className={cn('absolute inset-[-6px] rounded-full border-2 border-red-400/50 ripple')} />
            )}
            {/* Dot */}
            <div className={cn(
              'w-5 h-5 rounded-full border-2 border-white shadow-md flex items-center justify-center transition-transform group-hover:scale-125',
              RISK_COLORS[zone.risk].dot
            )}>
              {zone.risk === 'high' && <Flame className="h-2.5 w-2.5 text-white" />}
              {zone.risk === 'medium' && <Users className="h-2.5 w-2.5 text-white" />}
            </div>
            {/* Label */}
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-bold text-foreground bg-card/90 px-1 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-20">
              {zone.label}
            </span>
          </button>
        ))}

        {/* Tooltip for selected zone */}
        {selected && (
          <div
            className={cn('absolute z-30 w-44 p-2 rounded-lg border shadow-hover text-xs', RISK_COLORS[selected.risk].bg, RISK_COLORS[selected.risk].border)}
            style={{
              left: Math.min(selected.x + 5, 55) + '%',
              top: Math.max(selected.y - 20, 2) + '%',
            }}
          >
            <div className="flex items-center gap-1 mb-1">
              <span className={cn('font-bold', RISK_COLORS[selected.risk].text)}>{selected.label}</span>
              <span className={cn('ml-auto text-[9px] px-1.5 py-0.5 rounded-full font-bold', RISK_COLORS[selected.risk].badge)}>
                {selected.density}%
              </span>
            </div>
            <p className="text-muted-foreground text-[10px] text-pretty">{selected.advice}</p>
          </div>
        )}
      </div>

      <p className="text-[10px] text-muted-foreground text-center">
        Tap any hotspot for safety advice. Your position (gold dot) updates in real time.
      </p>
    </div>
  );
}
