import { Link } from "react-router-dom";
import { Star, Fuel, Users, Settings2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Vehicle } from "@/data/vehicles";

const typeLabels: Record<string, string> = {
  scooty: "Scooty",
  bike: "Bike",
  car: "Car",
  suv: "SUV",
};

const VehicleCard = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <div className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={vehicle.imageUrl}
          alt={vehicle.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 gradient-ocean border-0 text-primary-foreground">
          {typeLabels[vehicle.type]}
        </Badge>
        {!vehicle.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/50">
            <span className="rounded-full bg-card px-4 py-1 text-sm font-semibold text-foreground">Unavailable</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <h3 className="font-display font-semibold text-foreground">{vehicle.name}</h3>
            <p className="text-xs text-muted-foreground">{vehicle.providerName}</p>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="font-semibold text-foreground">{vehicle.rating}</span>
            <span className="text-muted-foreground">({vehicle.reviews})</span>
          </div>
        </div>
        <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Fuel className="h-3.5 w-3.5" />{vehicle.fuelType}</span>
          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{vehicle.seats} seats</span>
          <span className="flex items-center gap-1"><Settings2 className="h-3.5 w-3.5" />{vehicle.transmission}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-foreground">₹{vehicle.pricePerDay}</span>
            <span className="text-sm text-muted-foreground">/day</span>
          </div>
          <Button size="sm" disabled={!vehicle.available} asChild={vehicle.available}>
            {vehicle.available ? <Link to={`/vehicles/${vehicle.id}`}>View Details</Link> : <span>Unavailable</span>}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
