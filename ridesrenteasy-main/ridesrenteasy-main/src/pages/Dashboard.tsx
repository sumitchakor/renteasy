import { Calendar, Download, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { dummyBookings } from "@/data/vehicles";
import { useToast } from "@/hooks/use-toast";

const statusColors: Record<string, string> = {
  confirmed: "bg-primary/10 text-primary",
  completed: "bg-palm/10 text-palm",
  cancelled: "bg-destructive/10 text-destructive",
};

const Dashboard = () => {
  const { toast } = useToast();

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">My Bookings</h1>
        <p className="text-muted-foreground mt-1">Manage your vehicle rentals</p>

        <div className="mt-8 space-y-4">
          {dummyBookings.map((b) => (
            <div key={b.id} className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-display font-semibold text-foreground">{b.vehicleName}</h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[b.status]}`}>
                    {b.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {b.startDate} → {b.endDate}</span>
                  <span className="font-medium text-foreground">₹{b.totalPrice}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1"
                  onClick={() => toast({ title: "Invoice Downloaded", description: `Invoice for ${b.vehicleName} saved.` })}
                >
                  <Download className="h-4 w-4" /> Invoice
                </Button>
                {b.status === "confirmed" && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 text-destructive border-destructive/30 hover:bg-destructive/10"
                    onClick={() => toast({ title: "Booking Cancelled", description: `Your booking for ${b.vehicleName} has been cancelled.`, variant: "destructive" })}
                  >
                    <XCircle className="h-4 w-4" /> Cancel
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {dummyBookings.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg font-semibold text-foreground">No bookings yet</p>
            <p className="text-muted-foreground">Start exploring vehicles and book your first ride!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
