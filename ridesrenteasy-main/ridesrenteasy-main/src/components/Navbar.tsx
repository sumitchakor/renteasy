import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Car, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { User as SupaUser } from "@supabase/supabase-js";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<SupaUser | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    supabase.auth.getSession().then(({ data: { session } }) => setUser(session?.user ?? null));
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${isHome ? "glass" : "bg-card shadow-sm"}`}>
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-ocean">
            <Car className="h-5 w-5 text-primary-foreground" />
          </div>
          RentEasy
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
          <Link to="/vehicles" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Vehicles</Link>
          {user && <Link to="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">My Bookings</Link>}
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <User className="h-4 w-4" /> {user.user_metadata?.full_name || user.email?.split("@")[0]}
              </span>
              <Button size="sm" variant="outline" onClick={handleLogout} className="gap-1">
                <LogOut className="h-3.5 w-3.5" /> Logout
              </Button>
            </div>
          ) : (
            <Button size="sm" asChild>
              <Link to="/auth">Login</Link>
            </Button>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t bg-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link to="/" onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground">Home</Link>
            <Link to="/vehicles" onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground">Vehicles</Link>
            {user && <Link to="/dashboard" onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground">My Bookings</Link>}
            {user ? (
              <Button size="sm" variant="outline" onClick={() => { handleLogout(); setOpen(false); }} className="w-fit gap-1">
                <LogOut className="h-3.5 w-3.5" /> Logout
              </Button>
            ) : (
              <Button size="sm" asChild className="w-fit">
                <Link to="/auth" onClick={() => setOpen(false)}>Login</Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
