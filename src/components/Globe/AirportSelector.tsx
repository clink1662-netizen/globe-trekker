import { useState, useMemo } from 'react';
import { Check, ChevronsUpDown, Plane } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Airport } from '@/lib/flightCalculations';

interface AirportSelectorProps {
  airports: Airport[];
  selectedAirport: Airport | null;
  onSelect: (airport: Airport) => void;
  placeholder: string;
  excludeAirport?: Airport | null;
  variant?: 'from' | 'to';
}

export default function AirportSelector({
  airports,
  selectedAirport,
  onSelect,
  placeholder,
  excludeAirport,
  variant = 'from',
}: AirportSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filteredAirports = useMemo(() => {
    const filtered = airports.filter(airport => 
      airport.code !== excludeAirport?.code
    );

    if (!search) return filtered.slice(0, 50);

    const searchLower = search.toLowerCase();
    return filtered.filter(
      airport =>
        airport.code.toLowerCase().includes(searchLower) ||
        airport.city.toLowerCase().includes(searchLower) ||
        airport.country.toLowerCase().includes(searchLower) ||
        airport.name.toLowerCase().includes(searchLower)
    );
  }, [airports, excludeAirport, search]);

  const accentColor = variant === 'from' ? 'text-green-400' : 'text-red-400';
  const bgAccent = variant === 'from' ? 'bg-green-500/20' : 'bg-red-500/20';

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "w-full justify-between bg-background/50 backdrop-blur-sm border-border/50 hover:bg-background/70",
            "h-14 px-4 text-left font-normal",
            selectedAirport && bgAccent
          )}
        >
          {selectedAirport ? (
            <div className="flex items-center gap-3">
              <div className={cn("flex items-center justify-center w-10 h-10 rounded-lg", bgAccent)}>
                <span className={cn("font-bold text-sm", accentColor)}>
                  {selectedAirport.code}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-foreground">{selectedAirport.city}</span>
                <span className="text-xs text-muted-foreground truncate max-w-[180px]">
                  {selectedAirport.name}
                </span>
              </div>
            </div>
          ) : (
            <span className="text-muted-foreground flex items-center gap-2">
              <Plane className={cn("h-4 w-4", accentColor)} />
              {placeholder}
            </span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[340px] p-0 bg-background/95 backdrop-blur-md border-border/50" align="start">
        <Command className="bg-transparent">
          <CommandInput 
            placeholder="Search airports..." 
            value={search}
            onValueChange={setSearch}
            className="border-none focus:ring-0"
          />
          <CommandList>
            <CommandEmpty>No airport found.</CommandEmpty>
            <CommandGroup className="max-h-[300px] overflow-auto">
              {filteredAirports.map((airport) => (
                <CommandItem
                  key={airport.code}
                  value={airport.code}
                  onSelect={() => {
                    onSelect(airport);
                    setOpen(false);
                    setSearch('');
                  }}
                  className="flex items-center gap-3 py-3 cursor-pointer"
                >
                  <div className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-lg",
                    selectedAirport?.code === airport.code ? bgAccent : "bg-muted"
                  )}>
                    <span className={cn(
                      "font-bold text-xs",
                      selectedAirport?.code === airport.code ? accentColor : "text-muted-foreground"
                    )}>
                      {airport.code}
                    </span>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="font-medium text-sm">{airport.city}, {airport.country}</span>
                    <span className="text-xs text-muted-foreground truncate">
                      {airport.name}
                    </span>
                  </div>
                  <Check
                    className={cn(
                      "h-4 w-4",
                      selectedAirport?.code === airport.code ? "opacity-100" : "opacity-0",
                      accentColor
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
