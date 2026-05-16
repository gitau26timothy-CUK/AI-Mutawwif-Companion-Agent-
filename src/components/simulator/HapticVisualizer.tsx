import { cn } from '@/lib/utils';
import { Watch, Vibrate } from 'lucide-react';

interface Props {
  pattern: string | null;
  alertType: 'none' | 'gentle' | 'warn' | 'emergency';
}

const PATTERNS: Record<string, { label: string; dots: number[]; desc: string }> = {
  'turn-left':    { label: 'Turn Left',    dots: [1, 0, 0, 0], desc: 'Single short — turn left' },
  'turn-right':   { label: 'Turn Right',   dots: [1, 1, 0, 0], desc: 'Two short — turn right' },
  'forward':      { label: 'Go Forward',   dots: [1, 1, 1, 0], desc: 'Three short — move forward' },
  'stop':         { label: 'Stop',         dots: [1, 0, 1, 0], desc: 'Long-short — stop & wait' },
  'arrival':      { label: 'Arrived!',     dots: [1, 1, 1, 1], desc: 'Four pulses — destination reached' },
  'emergency':    { label: 'EMERGENCY',    dots: [1, 1, 1, 1], desc: 'Continuous — emergency alert' },
  'crowd-alert':  { label: 'Crowd Alert',  dots: [1, 1, 0, 1], desc: 'Rapid pattern — dense crowd ahead' },
};

export default function HapticVisualizer({ pattern, alertType }: Props) {
  const currentPattern = pattern ? PATTERNS[pattern] : null;

  return (
    <div className={cn(
      'p-3 rounded-lg border transition-all',
      alertType === 'emergency' ? 'bg-red-50 border-red-300' :
      alertType === 'warn' ? 'bg-orange-50 border-orange-200' :
      alertType === 'gentle' ? 'bg-yellow-50 border-yellow-200' :
      'bg-muted/50 border-border'
    )}>
      <div className="flex items-center gap-2 mb-2">
        <Watch className={cn(
          'h-4 w-4',
          alertType === 'none' ? 'text-muted-foreground' : 'text-primary'
        )} />
        <span className="text-xs font-bold text-foreground">Wristband / Watch</span>
        {currentPattern && (
          <span className={cn(
            'ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full',
            alertType === 'emergency' ? 'bg-red-100 text-red-700' :
            alertType === 'warn' ? 'bg-orange-100 text-orange-700' :
            'bg-primary/10 text-primary'
          )}>
            {currentPattern.label}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {/* Wristband graphic */}
        <div className={cn(
          'relative w-14 h-14 rounded-xl border-2 flex items-center justify-center shrink-0',
          alertType === 'none'
            ? 'border-border bg-muted'
            : alertType === 'emergency'
            ? 'border-destructive bg-red-100 band-alert'
            : 'border-primary bg-primary/10'
        )}>
          <Vibrate className={cn(
            'h-6 w-6',
            alertType === 'none' ? 'text-muted-foreground' : 'text-primary'
          )} />
          {alertType !== 'none' && (
            <div className="absolute inset-0 rounded-xl border-2 border-primary/30 ripple" />
          )}
        </div>

        {/* Haptic pattern dots */}
        <div className="flex-1 min-w-0">
          {currentPattern ? (
            <>
              <div className="flex gap-1.5 mb-1">
                {currentPattern.dots.map((active, i) => (
                  <div
                    key={i}
                    className={cn(
                      'w-5 h-5 rounded-sm border-2 transition-all',
                      active
                        ? alertType === 'emergency'
                          ? 'bg-destructive border-destructive band-alert'
                          : 'bg-primary border-primary'
                        : 'bg-muted border-border'
                    )}
                  />
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground">{currentPattern.desc}</p>
            </>
          ) : (
            <p className="text-[10px] text-muted-foreground">No haptic active — wristband standby</p>
          )}
        </div>
      </div>
    </div>
  );
}
