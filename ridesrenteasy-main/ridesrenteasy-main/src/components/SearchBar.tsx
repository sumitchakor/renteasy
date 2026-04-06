import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CalendarDays, Search, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/vehicles";
import { pickupPoints } from "@/data/vehicles";
import { getMinDate, getMaxDate } from "@/lib/dateUtils";

const SearchBar = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("Goa");
  const [pickupDate, setPickupDate] = useState("");
  const [dropDate, setDropDate] = useState("");
  const [pickupPoint, setPickupPoint] = useState("");

  const currentPickupPoints = pickupPoints[location] || [];

  const handleLocationChange = (newLocation: string) => {
    setLocation(newLocation);
    setPickupPoint(""); // reset pickup point when location changes
  };

  const handleSearch = () => {
    navigate(
      `/vehicles?location=${location}&pickup=${pickupDate}&drop=${dropDate}&pickupPoint=${encodeURIComponent(pickupPoint)}`
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto glass rounded-2xl p-2 shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">

        {/* Destination */}
        <div className="flex items-center gap-2 rounded-xl bg-background px-4 py-3">
          <MapPin className="h-5 w-5 text-primary shrink-0" />
          <div className="flex-1">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Destination
            </label>
            <select
              value={location}
              onChange={(e) => handleLocationChange(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-foreground outline-none"
            >
              {destinations.map((d) => (
                <option key={d.name} value={d.name}>{d.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Pickup Point */}
        <div className="flex items-center gap-2 rounded-xl bg-background px-4 py-3">
          <Navigation className="h-5 w-5 text-primary shrink-0" />
          <div className="flex-1">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Pickup Point
            </label>
            <select
              value={pickupPoint}
              onChange={(e) => setPickupPoint(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-foreground outline-none"
            >
              <option value="">Select location</option>
              {currentPickupPoints.map((p) => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Pickup Date */}
        <div className="flex items-center gap-2 rounded-xl bg-background px-4 py-3">
          <CalendarDays className="h-5 w-5 text-primary shrink-0" />
          <div className="flex-1">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Pickup Date
            </label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              min={getMinDate()}
              max={getMaxDate()}
              className="w-full bg-transparent text-sm font-medium text-foreground outline-none"
            />
          </div>
        </div>

        {/* Drop-off Date */}
        <div className="flex items-center gap-2 rounded-xl bg-background px-4 py-3">
          <CalendarDays className="h-5 w-5 text-primary shrink-0" />
          <div className="flex-1">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Drop-off Date
            </label>
            <input
              type="date"
              value={dropDate}
              onChange={(e) => setDropDate(e.target.value)}
              min={pickupDate || getMinDate()}
              max={getMaxDate()}
              className="w-full bg-transparent text-sm font-medium text-foreground outline-none"
            />
          </div>
        </div>
      </div>

      {/* Show selected pickup point info */}
      {pickupPoint && (
        <div className="mt-2 mx-1 mb-1 rounded-lg bg-primary/5 border border-primary/20 px-4 py-2.5 flex items-start gap-2">
          <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-primary">{pickupPoint}</p>
            <p className="text-xs text-muted-foreground">
              {currentPickupPoints.find((p) => p.name === pickupPoint)?.address} ·{" "}
              <span className="italic">
                {currentPickupPoints.find((p) => p.name === pickupPoint)?.landmark}
              </span>
            </p>
          </div>
        </div>
      )}

      <Button
        onClick={handleSearch}
        className="w-full mt-2 min-h-[48px] text-base font-semibold rounded-xl gap-2"
      >
        <Search className="h-5 w-5" /> Search Vehicles
      </Button>
    </div>
  );
};

export default SearchBar;
