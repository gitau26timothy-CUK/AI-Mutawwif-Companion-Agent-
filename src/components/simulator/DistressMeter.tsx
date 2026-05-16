import { cn } from '@/lib/utils';
import { AlertTriangle, Shield } from 'lucide-react';

interface Props {
  score: number;
  isActive: boolean;
}

function getLevel(score: number) {
  if (score < 40) return { label: 'Safe', color: 'text-green-600', barColor: 'bg-green-500', bg: 'bg-green-50 border-green-200' };
  if (score < 60) return { label: 'Check-in', color: 'text-yellow-600', barColor: 'bg-yellow-500', bg: 'bg-yellow-50 border-yellow-200' };
  if (score < 80) return { label: 'Alert Sent', color: 'text-orange-600', barColor: 'bg-orange-500', bg: 'bg-orange-50 border-orange-200' };
  return { label: 'EMERGENCY', color: 'text-destructive', barColor: 'bg-destructive', bg: 'bg-red-50 border-red-300' };
}

export default function DistressMeter({ score, isActive }: Props) {
  const level = getLevel(score);
  const isCritical = score >= 80;

  return (
    <div className={cn('p-3 rounded-lg border transition-all', level.bg, isCritical && isActive && 'distress-flash')}>
      <div className="flex items-center gap-2 mb-2">
        {isCritical ? (
          <AlertTriangle className={cn('h-4 w-4', level.color)} />
        ) : (
          <Shield className={cn('h-4 w-4', level.color)} />
        )}
        <span className="text-xs font-bold text-foreground">Distress Detection</span>
        <span className={cn('ml-auto text-xs font-bold', level.color)}>{level.label}</span>
      </div>

      {/* Bar */}
      <div className="w-full bg-muted rounded-full h-3 mb-1.5 overflow-hidden">
        <div
          className={cn('h-3 rounded-full transition-all duration-700', level.barColor)}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Score + thresholds */}
      <div className="flex items-center justify-between">
        <span className={cn('text-lg font-extrabold', level.color)}>{score}</span>
        <span className="text-[10px] text-muted-foreground">/ 100</span>
        <div className="flex gap-2 text-[9px] text-muted-foreground ml-auto">
          <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" />40</span>
          <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-full bg-orange-400 inline-block" />60</span>
          <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />80</span>
        </div>
      </div>

      {score >= 60 && (
        <p className="text-[10px] mt-1.5 font-medium text-orange-700">
          {score >= 80
            ? '🚨 Emergency alert sent to volunteer network + GPS broadcast'
            : '⚠️ Family and group leader notified via LoRa mesh'}
        </p>
      )}
    </div>
  );
}
