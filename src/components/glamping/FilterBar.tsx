"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Search, Calendar as CalendarIcon, MapPin, SlidersHorizontal, Users } from "lucide-react";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export function FilterBar() {
  const [location, setLocation] = useState("");
  const [date, setDate] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(1);
  
  // Filter States
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);

  const vibes = ["Riverside", "Forest", "Mountain View", "Family Friendly", "Couple"];
  const facilities = ["WiFi", "Water Heater", "BBQ", "Private Bathroom", "Bonfire"];

  const handleSearch = () => {
    // In a real app, this would update URL search params
    console.log("Searching for:", { location, date, guests, selectedVibes, selectedFacilities });
  };

  const toggleVibe = (vibe: string) => {
      setSelectedVibes(prev => 
        prev.includes(vibe) ? prev.filter(v => v !== vibe) : [...prev, vibe]
      );
  };

  const toggleFacility = (facility: string) => {
      setSelectedFacilities(prev => 
        prev.includes(facility) ? prev.filter(f => f !== facility) : [...prev, facility]
      );
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex gap-2">
        {/* Main Search Bar */}
        <div className="flex-1 bg-white rounded-full shadow-lg border p-2 flex flex-col md:flex-row gap-2 items-center">
        <div className="flex-1 flex items-center px-4 w-full">
            <MapPin className="text-muted-foreground w-5 h-5 mr-3" />
            <Input 
            placeholder="Where to?" 
            className="border-0 shadow-none focus-visible:ring-0 text-base px-0"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            />
        </div>
        
        <div className="hidden md:block w-px h-8 bg-border"></div>

        <div className="flex-1 w-full">
            <Popover>
            <PopoverTrigger asChild>
                <Button
                variant={"ghost"}
                className={cn(
                    "w-full justify-start text-left font-normal text-base hover:bg-transparent px-4",
                    !date && "text-muted-foreground"
                )}
                >
                <CalendarIcon className="mr-3 h-5 w-5" />
                {date?.from ? (
                    date.to ? (
                    <>
                        {format(date.from, "LLL dd")} - {format(date.to, "LLL dd")}
                    </>
                    ) : (
                    format(date.from, "LLL dd")
                    )
                ) : (
                    <span>Any week</span>
                )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
                />
            </PopoverContent>
            </Popover>
        </div>

        <div className="hidden md:block w-px h-8 bg-border"></div>

        <div className="flex-1 flex items-center px-4 w-full">
            <Users className="text-muted-foreground w-5 h-5 mr-3" />
            <Input 
                type="number"
                min={1}
                placeholder="Guests" 
                className="border-0 shadow-none focus-visible:ring-0 text-base px-0"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
            />
        </div>

        <Button size="lg" className="rounded-full w-full md:w-auto px-8" onClick={handleSearch}>
            <Search className="w-4 h-4 mr-2" />
            Search
        </Button>
        </div>

        {/* Filter Trigger Button */}
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="h-[66px] w-[66px] rounded-full shadow-lg border-2 border-primary/10">
                    <SlidersHorizontal className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription>
                        Narrow down your search results.
                    </SheetDescription>
                </SheetHeader>
                
                <div className="py-6 space-y-8">
                    {/* Vibe Filter */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Vibe</h3>
                        <div className="flex flex-wrap gap-2">
                            {vibes.map((vibe) => (
                                <Badge 
                                    key={vibe}
                                    variant={selectedVibes.includes(vibe) ? "default" : "outline"}
                                    className="cursor-pointer text-sm py-2 px-4"
                                    onClick={() => toggleVibe(vibe)}
                                >
                                    {vibe}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    <div className="h-px bg-border" />

                    {/* Facilities Filter */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Facilities</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {facilities.map((facility) => (
                                <div key={facility} className="flex items-center space-x-2">
                                    <Checkbox 
                                        id={facility} 
                                        checked={selectedFacilities.includes(facility)}
                                        onCheckedChange={() => toggleFacility(facility)}
                                    />
                                    <Label 
                                        htmlFor={facility} 
                                        className="text-base font-normal cursor-pointer w-full"
                                    >
                                        {facility}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <SheetFooter>
                    <SheetClose asChild>
                         <Button type="submit" className="w-full" onClick={handleSearch}>
                            Show Results
                         </Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    </div>
  );
}
