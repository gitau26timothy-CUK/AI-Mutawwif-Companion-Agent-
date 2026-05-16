import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { RITUAL_STEPS } from '@/types/simulator';

interface Props {
  currentStep: number;
}

export default function RitualTracker({ currentStep }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-foreground text-sm">Ritual Progress</h3>
        <span className="text-xs font-semibold text-muted-foreground">
          {currentStep + 1} / {RITUAL_STEPS.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-muted rounded-full h-2 mb-4">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-500"
          style={{ width: `${((currentStep + 1) / RITUAL_STEPS.length) * 100}%` }}
        />
      </div>

      {/* Steps */}
      <div className="flex gap-1 overflow-x-auto pb-2">
        {RITUAL_STEPS.map((step, i) => (
          <div
            key={step.id}
            className={cn(
              'flex flex-col items-center gap-1 flex-shrink-0',
              'min-w-0'
            )}
          >
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                i < currentStep
                  ? 'bg-primary border-primary text-primary-foreground'
                  : i === currentStep
                  ? 'bg-accent border-accent text-accent-foreground scale-110 shadow-md'
                  : 'bg-muted border-border text-muted-foreground'
              )}
            >
              {i < currentStep ? (
                <Check className="h-4 w-4" />
              ) : (
                <span className="text-[10px] font-bold">{i + 1}</span>
              )}
            </div>
            <span
              className={cn(
                'text-[9px] font-medium text-center leading-tight',
                i === currentStep ? 'text-accent font-bold' : i < currentStep ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {step.shortLabel}
            </span>
          </div>
        ))}
      </div>

      {/* Current step detail */}
      <div className="mt-3 p-3 bg-primary/8 border border-primary/20 rounded-lg">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold text-primary uppercase tracking-wide">Now</span>
          <span className="text-sm font-bold text-foreground">{RITUAL_STEPS[currentStep].label}</span>
          <span className="ml-auto text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {RITUAL_STEPS[currentStep].location}
          </span>
        </div>
        <p className="text-xs text-muted-foreground text-pretty">{RITUAL_STEPS[currentStep].description}</p>
        {currentStep < RITUAL_STEPS.length - 1 && (
          <p className="text-[10px] text-primary/70 mt-1.5">
            Next: <span className="font-semibold">{RITUAL_STEPS[currentStep + 1].label}</span> at {RITUAL_STEPS[currentStep + 1].location}
          </p>
        )}
      </div>
    </div>
  );
}
