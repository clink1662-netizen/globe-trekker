import { useState, useCallback, useMemo } from 'react';
import Globe from './Globe';
import ControlPanel from './ControlPanel';
import FlightInfoPanel from './FlightInfoPanel';
import { Airport, getFlightInfo, FlightInfo } from '@/lib/flightCalculations';
import airportsData from '@/data/airports.json';

export default function GlobeContainer() {
  const [fromAirport, setFromAirport] = useState<Airport | null>(null);
  const [toAirport, setToAirport] = useState<Airport | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const airports = airportsData as Airport[];

  const flightInfo: FlightInfo | null = useMemo(() => {
    if (fromAirport && toAirport) {
      return getFlightInfo(fromAirport, toAirport);
    }
    return null;
  }, [fromAirport, toAirport]);

  const handleSwap = useCallback(() => {
    const temp = fromAirport;
    setFromAirport(toAirport);
    setToAirport(temp);
  }, [fromAirport, toAirport]);

  const handleAnimate = useCallback(() => {
    if (fromAirport && toAirport) {
      setIsAnimating(true);
    }
  }, [fromAirport, toAirport]);

  const handleReset = useCallback(() => {
    setFromAirport(null);
    setToAirport(null);
    setIsAnimating(false);
  }, []);

  const canAnimate = Boolean(fromAirport && toAirport);

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Globe */}
      <div className="absolute inset-0">
        <Globe
          fromAirport={fromAirport}
          toAirport={toAirport}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
        />
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
              Flight Path <span className="text-sky-400">Explorer</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Interactive 3D globe with animated flight routes
            </p>
          </div>
        </div>

        {/* Controls - Left side */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 w-full max-w-sm pointer-events-auto">
          <ControlPanel
            airports={airports}
            fromAirport={fromAirport}
            toAirport={toAirport}
            onFromChange={setFromAirport}
            onToChange={setToAirport}
            onSwap={handleSwap}
            onAnimate={handleAnimate}
            onReset={handleReset}
            isAnimating={isAnimating}
            canAnimate={canAnimate}
          />
        </div>

        {/* Flight Info - Right side */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-full max-w-sm pointer-events-auto hidden lg:block">
          <FlightInfoPanel flightInfo={flightInfo} isAnimating={isAnimating} />
        </div>

        {/* Mobile Flight Info - Bottom */}
        <div className="absolute bottom-6 left-6 right-6 pointer-events-auto lg:hidden">
          <FlightInfoPanel flightInfo={flightInfo} isAnimating={isAnimating} />
        </div>

        {/* Instructions */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:block">
          <div className="bg-background/30 backdrop-blur-sm rounded-full px-4 py-2 border border-border/30">
            <p className="text-xs text-muted-foreground">
              Drag to rotate • Scroll to zoom
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
