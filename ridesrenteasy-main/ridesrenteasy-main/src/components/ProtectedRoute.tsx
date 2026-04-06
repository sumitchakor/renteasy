import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session?.user) {
        navigate("/auth", { replace: true, state: { from: location.pathname } });
      }
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session?.user) {
        navigate("/auth", { replace: true, state: { from: location.pathname } });
      }
    });
    return () => subscription.unsubscribe();
  }, [navigate, location.pathname]);

  if (loading) return <div className="flex min-h-screen items-center justify-center pt-20"><p className="text-muted-foreground">Loading...</p></div>;
  if (!user) return null;
  return <>{children}</>;
};

export default ProtectedRoute;
