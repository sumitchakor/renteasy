import { Link } from "react-router-dom";
import { Bike, Car, Shield, MapPin, Smartphone, Star, TrendingUp, Users, Zap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchBar from "@/components/SearchBar";
import VehicleCard from "@/components/VehicleCard";
import DestinationMap from "@/components/DestinationMap";
import { vehicles, destinations } from "@/data/vehicles";
import heroImage from "@/assets/hero-goa.jpg";

const features = [
  { icon: Smartphone, title: "Book in Seconds", desc: "No more haggling with local shops. Book your ride instantly from your phone." },
  { icon: Shield, title: "Verified Vehicles", desc: "All vehicles are inspected and insured. Ride worry-free with full coverage." },
  { icon: MapPin, title: "Doorstep Delivery", desc: "Get your vehicle delivered to your hotel or the nearest pickup point." },
  { icon: Star, title: "Trusted Providers", desc: "Rated and reviewed local partners ensure quality and reliability." },
];

const stats = [
  { value: "500+", label: "Vehicles" },
  { value: "50+", label: "Partners" },
  { value: "10K+", label: "Happy Riders" },
  { value: "4.8★", label: "Avg Rating" },
];

const Index = () => {
  const featured = vehicles.filter((v) => v.available).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <img src={heroImage} alt="Goa beach with vehicles" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        <div className="container relative z-10 mx-auto px-4 py-32">
          <div className="max-w-2xl animate-fade-in">
            <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm mb-6">
              🏖️ Now live in Goa, Manali & more
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">
              Explore freely.<br />
              <span className="text-accent">Rent easily.</span>
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 md:text-xl">
              Book bikes, scooties, cars & SUVs at India's top tourist destinations. No paperwork, no hassle — just ride.
            </p>
          </div>
          <div className="mt-10 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-card">
        <div className="container mx-auto grid grid-cols-2 gap-4 px-4 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-bold text-primary md:text-3xl font-display">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">The Problem</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Renting a vehicle in tourist spots is still stuck in the past
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Travelers visiting places like Goa, Manali, or Jaipur face a chaotic, offline rental experience. Unreliable local vendors, no price transparency, hidden charges, and no digital records — it's a gamble every time. There's no trusted platform to compare options, verify vehicles, or book in advance.
            </p>
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Our Solution</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              RentEasy — Your ride, sorted before you land
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              RentEasy connects travelers with verified local rental providers through a clean, modern platform. Compare prices, check real reviews, book instantly, and get your vehicle delivered to your doorstep. Everything is transparent, insured, and digital.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Why RentEasy</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">Built for the modern traveler</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Map */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-8">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Explore</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">Available in {destinations.length} destinations</h2>
          <p className="mt-2 text-muted-foreground">Click on any marker to explore vehicles</p>
        </div>
        <DestinationMap className="h-72 md:h-96 shadow-lg" />
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {destinations.map((d) => (
            <Link key={d.name} to={`/vehicles?location=${d.name}`}>
              <span className="inline-block rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-foreground shadow-sm transition-all hover:shadow-md hover:border-primary">
                {d.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Popular Rides</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-foreground">Featured vehicles in Goa</h2>
          </div>
          <Button variant="ghost" className="hidden md:flex gap-1 text-primary" asChild>
            <Link to="/vehicles">View all <ChevronRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
        <div className="mt-6 text-center md:hidden">
          <Button asChild><Link to="/vehicles">View All Vehicles</Link></Button>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Market Opportunity</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">A fast-growing market</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-card p-6 shadow-sm">
              <TrendingUp className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-display font-semibold text-foreground">₹50,000 Cr Market</h3>
              <p className="mt-2 text-sm text-muted-foreground">India's vehicle rental market is projected to reach ₹50,000 crores by 2028, driven by tourism growth.</p>
            </div>
            <div className="rounded-xl bg-card p-6 shadow-sm">
              <Users className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-display font-semibold text-foreground">80M+ Domestic Tourists</h3>
              <p className="mt-2 text-sm text-muted-foreground">Goa alone sees 8M+ tourists annually. Most rely on informal rental networks with zero digital presence.</p>
            </div>
            <div className="rounded-xl bg-card p-6 shadow-sm">
              <Zap className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-display font-semibold text-foreground">Digital-First Future</h3>
              <p className="mt-2 text-sm text-muted-foreground">With UPI and digital adoption booming, travelers expect seamless online booking — but options barely exist.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-ocean py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">Ready to hit the road?</h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/80">Browse hundreds of vehicles in Goa and book your perfect ride in under 2 minutes.</p>
          <Button size="lg" variant="secondary" className="mt-8 text-base font-semibold" asChild>
            <Link to="/vehicles">Explore Vehicles</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
