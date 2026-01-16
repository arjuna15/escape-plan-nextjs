import { Car, Truck, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AccessInfoBadgeProps {
  accessType: string; // "city_car" | "suv_only" | "motor_only"
}

export function AccessInfoBadge({ accessType }: AccessInfoBadgeProps) {
  if (accessType === "city_car") {
    return (
      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 flex gap-1 items-center px-3 py-1">
        <Car className="h-3 w-3" />
        City Car Friendly
      </Badge>
    );
  }

  if (accessType === "suv_only") {
    return (
      <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 flex gap-1 items-center px-3 py-1">
        <Truck className="h-3 w-3" />
        SUV Recommended
      </Badge>
    );
  }

  if (accessType === "motor_only") {
    return (
      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 flex gap-1 items-center px-3 py-1">
        <AlertTriangle className="h-3 w-3" />
        Off-road / 4x4 Only
      </Badge>
    );
  }

  return null;
}
