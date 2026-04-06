import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import VehicleCard from "@/components/VehicleCard";
import DestinationMap from "@/components/DestinationMap";
import { vehicles, destinations, type VehicleType, type FuelType, type TransmissionType } from "@/data/vehicles";

const vehicleTypes: { value: VehicleType; label: string }[] = [
  { value: "scooty", label: "Scooty" },
  { value: "bike", label: "Bike" },
  { value: "car", label: "Car" },
  { value: "suv", label: "SUV" },
];

const fuelTypes: { value: FuelType; label: string }[] = [
  { value: "petrol", label: "Petrol" },
  { value: "diesel", label: "Diesel" },
  { value: "electric", label: "Electric" },
];

const Vehicles = () => {
  const [searchParams] = useSearchParams();
  const locationParam = searchParams.get("location") || "Goa";

  const [locationFilter, setLocationFilter] = useState(locationParam);
  const [typeFilter, setTypeFilter] = useState<VehicleType | "">("");
  const [fuelFilter, setFuelFilter] = useState<FuelType | "">("");
  const [transFilter, setTransFilter] = useState<TransmissionType | "">("");
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      if (v.location !== locationFilter) return false;
      if (typeFilter && v.type !== typeFilter) return false;
      if (fuelFilter && v.fuelType !== fuelFilter) return false;
      if (transFilter && v.transmission !== transFilter) return false;
      if (v.pricePerDay > maxPrice) return false;
      return true;
    });
  }, [locationFilter, typeFilter, fuelFilter, transFilter, maxPrice]);

  const activeFilters = [typeFilter, fuelFilter, transFilter].filter(Boolean).length + (maxPrice < 5000 ? 1 : 0);

  const clearFilters = () => {
    setTypeFilter("");
    setFuelFilter("");
    setTransFilter("");
    setMaxPrice(5000);
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Destination</h4>
        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"
        >
          {destinations.map((d) => (
            <option key={d.name} value={d.name}>{d.label}</option>
          ))}
        </select>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Vehicle Type</h4>
        <div className="flex flex-wrap gap-2">
          {vehicleTypes.map((t) => (
            <Badge key={t.value} variant={typeFilter === t.value ? "default" : "outline"} className="cursor-pointer" onClick={() => setTypeFilter(typeFilter === t.value ? "" : t.value)}>
              {t.label}
            </Badge>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Fuel Type</h4>
        <div className="flex flex-wrap gap-2">
          {fuelTypes.map((f) => (
            <Badge key={f.value} variant={fuelFilter === f.value ? "default" : "outline"} className="cursor-pointer" onClick={() => setFuelFilter(fuelFilter === f.value ? "" : f.value)}>
              {f.label}
            </Badge>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Transmission</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant={transFilter === "manual" ? "default" : "outline"} className="cursor-pointer" onClick={() => setTransFilter(transFilter === "manual" ? "" : "manual")}>Manual</Badge>
          <Badge variant={transFilter === "automatic" ? "default" : "outline"} className="cursor-pointer" onClick={() => setTransFilter(transFilter === "automatic" ? "" : "automatic")}>Automatic</Badge>
        </div>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold text-foreground">Max Price: ₹{maxPrice}/day</h4>
        <input type="range" min={200} max={5000} step={100} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-primary" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Map */}
        <div className="mb-6">
          <DestinationMap selectedLocation={locationFilter} className="h-48 md:h-64" />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl flex items-center gap-2">
              <MapPin className="h-6 w-6 text-primary" /> Vehicles in {locationFilter}
            </h1>
            <p className="text-sm text-muted-foreground">{filtered.length} vehicles found</p>
          </div>
          <div className="flex items-center gap-2">
            {activeFilters > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-destructive gap-1">
                <X className="h-4 w-4" /> Clear
              </Button>
            )}
            <Button variant="outline" size="sm" className="md:hidden gap-1" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="h-4 w-4" /> Filters {activeFilters > 0 && `(${activeFilters})`}
            </Button>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className="hidden w-64 shrink-0 md:block">
            <div className="sticky top-24 rounded-xl border bg-card p-5">
              <h3 className="mb-4 font-display font-semibold text-foreground">Filters</h3>
              <FilterPanel />
            </div>
          </aside>

          {showFilters && (
            <div className="fixed inset-0 z-50 bg-foreground/50 md:hidden" onClick={() => setShowFilters(false)}>
              <div className="absolute bottom-0 left-0 right-0 max-h-[70vh] overflow-y-auto rounded-t-2xl bg-card p-6" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-foreground">Filters</h3>
                  <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}><X className="h-5 w-5" /></Button>
                </div>
                <FilterPanel />
                <Button className="mt-6 w-full" onClick={() => setShowFilters(false)}>Apply Filters</Button>
              </div>
            </div>
          )}

          <div className="flex-1">
            {filtered.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((v) => (
                  <VehicleCard key={v.id} vehicle={v} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-lg font-semibold text-foreground">No vehicles found</p>
                <p className="text-muted-foreground">Try adjusting your filters or selecting a different destination</p>
                <Button variant="outline" className="mt-4" onClick={clearFilters}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vehicles;
