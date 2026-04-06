import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Star, Fuel, Users, Settings2, Shield, MapPin, ChevronLeft, Check, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { vehicles, pickupPoints } from "@/data/vehicles";
import { useToast } from "@/hooks/use-toast";
import { getMinDate, getMaxDate } from "@/lib/dateUtils";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const vehicle = vehicles.find((v) => v.id === id);

  const [startDate, setStartDate] = useState(searchParams.get("pickup") || "");
  const [endDate, setEndDate] = useState(searchParams.get("drop") || "");
  const [pickupPoint, setPickupPoint] = useState(searchParams.get("pickupPoint") || "");
  const [booking, setBooking] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setUser(session?.user ?? null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (!vehicle) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">Vehicle not found</p>
          <Button className="mt-4" onClick={() => navigate("/vehicles")}>Back to Vehicles</Button>
        </div>
      </div>
    );
  }

  const locationPickupPoints = pickupPoints[vehicle.location] || [];
  const selectedPickupInfo = locationPickupPoints.find((p) => p.name === pickupPoint);

  const days = startDate && endDate
    ? Math.max(1, Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000))
    : 0;
  const total = days * vehicle.pricePerDay;

  const handleBook = () => {
    if (!user) {
      toast({ title: "Login required", description: "Please login to book a vehicle.", variant: "destructive" });
      navigate("/auth", { state: { from: `/vehicles/${id}` } });
      return;
    }
    if (!startDate || !endDate) {
      toast({ title: "Please select dates", description: "Choose pickup and drop-off dates.", variant: "destructive" });
      return;
    }
    if (!pickupPoint) {
      toast({ title: "Select pickup point", description: "Choose where you want to pick up the vehicle.", variant: "destructive" });
      return;
    }
    const totalAmount = total + vehicle.deposit;
    navigate(
      `/payment?amount=${totalAmount}&vehicle=${encodeURIComponent(vehicle.name)}&days=${days}&pickupPoint=${encodeURIComponent(pickupPoint)}&startDate=${startDate}&endDate=${endDate}`
    );
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-4 gap-1 text-muted-foreground" onClick={() => navigate(-1)}>
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Image & Info */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl">
              <img src={vehicle.imageUrl} alt={vehicle.name} className="h-64 w-full object-cover sm:h-96" />
            </div>
            <div className="mt-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">{vehicle.name}</h1>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-4 w-4" /> {vehicle.location} · {vehicle.providerName}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="text-lg font-bold text-foreground">{vehicle.rating}</span>
                  <span className="text-muted-foreground">({vehicle.reviews} reviews)</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <Badge variant="secondary" className="gap-1"><Fuel className="h-3.5 w-3.5" /> {vehicle.fuelType}</Badge>
                <Badge variant="secondary" className="gap-1"><Users className="h-3.5 w-3.5" /> {vehicle.seats} seats</Badge>
                <Badge variant="secondary" className="gap-1"><Settings2 className="h-3.5 w-3.5" /> {vehicle.transmission}</Badge>
              </div>

              <p className="mt-6 text-muted-foreground leading-relaxed">{vehicle.description}</p>

              <div className="mt-6">
                <h3 className="font-display font-semibold text-foreground mb-3">What's Included</h3>
                <div className="grid gap-2 sm:grid-cols-2">
                  {vehicle.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-palm" /> {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Pickup Points Info */}
              {locationPickupPoints.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-display font-semibold text-foreground mb-3">
                    📍 Available Pickup Points in {vehicle.location}
                  </h3>
                  <div className="space-y-3">
                    {locationPickupPoints.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setPickupPoint(p.name)}
                        className={`cursor-pointer rounded-xl border p-4 transition-all ${
                          pickupPoint === p.name
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "bg-card hover:border-primary/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2">
                            <Navigation className={`h-4 w-4 mt-0.5 shrink-0 ${pickupPoint === p.name ? "text-primary" : "text-muted-foreground"}`} />
                            <div>
                              <p className="font-semibold text-sm text-foreground">{p.name}</p>
                              <p className="text-xs text-muted-foreground">{p.address}</p>
                              <p className="text-xs text-muted-foreground italic mt-0.5">🏛️ {p.landmark}</p>
                            </div>
                          </div>
                          {pickupPoint === p.name && (
                            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                              <Check className="h-3 w-3 text-primary-foreground" />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border bg-card p-6 shadow-sm">
              <div className="mb-4 text-center">
                <span className="text-3xl font-bold text-foreground">₹{vehicle.pricePerDay}</span>
                <span className="text-muted-foreground">/day</span>
              </div>
              <div className="space-y-4">

                {/* Pickup Point Selector */}
                <div>
                  <label className="text-sm font-medium text-foreground">Pickup Point</label>
                  <select
                    value={pickupPoint}
                    onChange={(e) => setPickupPoint(e.target.value)}
                    className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"
                  >
                    <option value="">Select pickup location</option>
                    {locationPickupPoints.map((p) => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                  {selectedPickupInfo && (
                    <p className="mt-1 text-xs text-muted-foreground italic">
                      📍 {selectedPickupInfo.landmark}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground">Pickup Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    min={getMinDate()}
                    max={getMaxDate()}
                    className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Drop-off Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    min={startDate || getMinDate()}
                    max={getMaxDate()}
                    className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"
                  />
                </div>

                {days > 0 && (
                  <div className="space-y-2 rounded-lg bg-secondary p-4 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>₹{vehicle.pricePerDay} × {days} days</span>
                      <span className="text-foreground font-medium">₹{total}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Security deposit</span>
                      <span className="text-foreground font-medium">₹{vehicle.deposit}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-semibold text-foreground">
                      <span>Total</span>
                      <span>₹{total + vehicle.deposit}</span>
                    </div>
                  </div>
                )}

                <Button
                  className="w-full text-base"
                  size="lg"
                  onClick={handleBook}
                  disabled={booking || !vehicle.available}
                >
                  {booking ? "Processing..." : "Book Now"}
                </Button>
                <p className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                  <Shield className="h-3.5 w-3.5" /> Free cancellation up to 24h before pickup
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;
