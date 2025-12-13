import { Play, RotateCcw, ArrowRightLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Airport } from '@/lib/flightCalculations';
import AirportSelector from './AirportSelector';

interface ControlPanelProps {
  airports: Airport[];
  fromAirport: Airport | null;
  toAirport: Airport | null;
  onFromChange: (airport: Airport) => void;
  onToChange: (airport: Airport) => void;
  onSwap: () => void;
  onAnimate: () => void;
  onReset: () => void;
  isAnimating: boolean;
  canAnimate: boolean;
}

export default function ControlPanel({
  airports,
  fromAirport,
  toAirport,
  onFromChange,
  onToChange,
  onSwap,
  onAnimate,
  onReset,
  isAnimating,
  canAnimate,
}: ControlPanelProps) {
  return (
    <div className="bg-background/30 backdrop-blur-md rounded-2xl border border-border/30 p-6 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-foreground">Flight Route</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onSwap}
          disabled={!fromAirport || !toAirport}
          className="h-8 w-8 text-muted-foreground hover:text-foreground"
        >
          <ArrowRightLeft className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-wide mb-1.5 block">
            From
          </label>
          <AirportSelector
            airports={airports}
            selectedAirport={fromAirport}
            onSelect={onFromChange}
            placeholder="Select departure"
            excludeAirport={toAirport}
            variant="from"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-wide mb-1.5 block">
            To
          </label>
          <AirportSelector
            airports={airports}
            selectedAirport={toAirport}
            onSelect={onToChange}
            placeholder="Select arrival"
            excludeAirport={fromAirport}
            variant="to"
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          onClick={onAnimate}
          disabled={!canAnimate || isAnimating}
          className="flex-1 bg-sky-500 hover:bg-sky-600 text-white"
        >
          <Play className="h-4 w-4 mr-2" />
          {isAnimating ? 'Flying...' : 'Fly Route'}
        </Button>
        <Button
          variant="outline"
          onClick={onReset}
          disabled={isAnimating}
          className="bg-background/50 border-border/50 hover:bg-background/70"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
