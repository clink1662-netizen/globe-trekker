import { Plane, Clock, MapPin, ArrowRight } from 'lucide-react';
import { FlightInfo } from '@/lib/flightCalculations';
import { cn } from '@/lib/utils';

interface FlightInfoPanelProps {
  flightInfo: FlightInfo | null;
  isAnimating: boolean;
}

export default function FlightInfoPanel({ flightInfo, isAnimating }: FlightInfoPanelProps) {
  if (!flightInfo) {
    return (
      <div className="bg-background/30 backdrop-blur-md rounded-2xl border border-border/30 p-6">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Plane className="h-5 w-5" />
          <span className="text-sm">Select departure and arrival airports to see flight details</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background/30 backdrop-blur-md rounded-2xl border border-border/30 overflow-hidden">
      {/* Route header */}
      <div className="bg-gradient-to-r from-green-500/20 via-sky-500/20 to-red-500/20 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{flightInfo.from.code}</div>
              <div className="text-xs text-muted-foreground">{flightInfo.from.city}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-px bg-gradient-to-r from-green-400 to-transparent" />
              <Plane className={cn(
                "h-5 w-5 text-sky-400 transition-transform duration-300",
                isAnimating && "animate-pulse"
              )} />
              <div className="w-8 h-px bg-gradient-to-l from-red-400 to-transparent" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{flightInfo.to.code}</div>
              <div className="text-xs text-muted-foreground">{flightInfo.to.city}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Flight details */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-sky-500/20">
              <MapPin className="h-5 w-5 text-sky-400" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Distance</div>
              <div className="text-lg font-semibold text-foreground">
                {flightInfo.distance.toLocaleString()} km
              </div>
              <div className="text-xs text-muted-foreground">
                ({Math.round(flightInfo.distance * 0.621371).toLocaleString()} mi)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-500/20">
              <Clock className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Flight Time</div>
              <div className="text-lg font-semibold text-foreground">
                {flightInfo.flightTimeFormatted}
              </div>
              <div className="text-xs text-muted-foreground">
                Est. at 900 km/h
              </div>
            </div>
          </div>
        </div>

        {/* Route details */}
        <div className="mt-6 pt-4 border-t border-border/30">
          <div className="flex items-start gap-3">
            <ArrowRight className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">{flightInfo.from.name}</span>
              <span className="mx-2">→</span>
              <span className="text-foreground font-medium">{flightInfo.to.name}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
