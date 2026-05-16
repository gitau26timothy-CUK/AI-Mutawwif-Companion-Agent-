import { cn } from '@/lib/utils';

interface Props {
  direction: number; // degrees 0-360, 0 = North/ahead
}

export default function SpatialAudioViz({ direction }: Props) {
  const rings = [1, 2, 3];
  const waves = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
      <p className="text-xs font-bold text-primary mb-2">Spatial Audio — Blind Mode</p>
      <div className="flex items-center gap-4">
        {/* Circular visualizer */}
        <div className="relative w-20 h-20 shrink-0">
          {/* rings */}
          {rings.map(r => (
            <div
              key={r}
              className="absolute inset-0 rounded-full border border-primary/20"
              style={{ margin: `${(r - 1) * 10}px` }}
            />
          ))}
          {/* directional waves */}
          {waves.map(angle => {
            const diff = Math.abs(((angle - direction) % 360 + 360) % 360);
            const normalized = diff > 180 ? 360 - diff : diff;
            const intensity = Math.max(0, 1 - normalized / 90);
            if (intensity < 0.1) return null;
            const rad = (angle - 90) * (Math.PI / 180);
            const cx = 40 + 28 * Math.cos(rad);
            const cy = 40 + 28 * Math.sin(rad);
            return (
              <div
                key={angle}
                className="absolute w-2 h-2 rounded-full bg-primary"
                style={{
                  left: cx - 4,
                  top: cy - 4,
                  opacity: intensity,
                  transform: `scale(${0.5 + intensity * 0.8})`,
                }}
              />
            );
          })}
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 w-3 h-3 -mt-1.5 -ml-1.5 rounded-full bg-accent" />
          {/* Direction arrow */}
          <div
            className="absolute top-1/2 left-1/2 w-0.5 h-7 bg-primary origin-bottom -ml-px"
            style={{ transform: `rotate(${direction}deg)`, transformOrigin: 'bottom center', bottom: '50%', top: 'auto' }}
          />
        </div>

        {/* Text info */}
        <div className="min-w-0">
          <p className="text-sm font-bold text-foreground">
            {direction}° — {getCompassLabel(direction)}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">Audio cone: {Math.round(direction)}° direction</p>
          <p className="text-[10px] text-primary mt-1 font-medium">
            "Kaaba is at your {getClockPosition(direction)} position"
          </p>
        </div>
      </div>
    </div>
  );
}

function getCompassLabel(deg: number): string {
  const dirs = ['North', 'NE', 'East', 'SE', 'South', 'SW', 'West', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

function getClockPosition(deg: number): string {
  const hour = Math.round(deg / 30) % 12 || 12;
  return `${hour} o'clock`;
}
