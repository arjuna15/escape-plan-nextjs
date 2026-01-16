"use client"

import { Cloud, CloudRain, Sun, Wind } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

interface WeatherWidgetProps {
  locationName: string;
}

// Mock function to simulate weather data
const getMockWeather = () => {
  const forecasts = [
    { day: "Today", temp: "22°C", icon: Sun, condition: "Sunny" },
    { day: "Tomorrow", temp: "20°C", icon: Cloud, condition: "Cloudy" },
    { day: "Wed", temp: "18°C", icon: CloudRain, condition: "Rainy" },
  ];
  return forecasts;
};

export function WeatherWidget({ locationName }: WeatherWidgetProps) {
  const [forecasts, setForecasts] = useState<any[]>([]);

  useEffect(() => {
    // In real app, fetch from /api/weather?lat=...&lng=...
    setForecasts(getMockWeather());
  }, []);

  return (
    <Card className="border-0 shadow-none bg-blue-50/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Wind className="h-4 w-4" />
          Weather Forecast for {locationName}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center gap-4">
          {forecasts.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="text-xs font-semibold text-muted-foreground mb-1">{item.day}</span>
              <item.icon className="h-8 w-8 text-blue-500 mb-1" />
              <span className="text-sm font-bold">{item.temp}</span>
              <span className="text-[10px] text-muted-foreground">{item.condition}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
