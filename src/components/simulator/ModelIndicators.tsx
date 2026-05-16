import { cn } from '@/lib/utils';
import type { ModelStatus } from '@/types/simulator';

interface Props {
  status: ModelStatus;
  activeModel: string | null;
}

const models = [
  { key: 'asr', label: 'ASR', desc: 'Speech Recognition' },
  { key: 'llm', label: 'LLM', desc: 'Companion AI' },
  { key: 'ritual', label: 'Ritual', desc: 'State Tracker' },
  { key: 'tts', label: 'TTS', desc: 'Voice Synthesis' },
  { key: 'safety', label: 'Safety', desc: 'Distress Monitor' },
] as const;

export default function ModelIndicators({ status, activeModel }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {models.map(m => {
        const isActive = activeModel === m.key || (m.key === 'safety' && status.safety);
        const isOn = status[m.key as keyof ModelStatus];
        return (
          <div
            key={m.key}
            className={cn(
              'flex flex-col items-center px-3 py-2 rounded-lg border text-center transition-all duration-300',
              isActive
                ? 'bg-primary border-primary text-primary-foreground shadow-md scale-105'
                : isOn
                ? 'bg-primary/10 border-primary/30 text-primary'
                : 'bg-muted border-border text-muted-foreground'
            )}
          >
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  'w-2 h-2 rounded-full',
                  isActive ? 'bg-accent model-indicator-active' : isOn ? 'bg-primary/60' : 'bg-muted-foreground/30'
                )}
              />
              <span className="text-xs font-bold">{m.label}</span>
            </div>
            <span className="text-[10px] mt-0.5 opacity-75 whitespace-nowrap">{m.desc}</span>
          </div>
        );
      })}
    </div>
  );
}
