import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CreditCard, Smartphone, Building2, Check, Shield, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const paymentMethods = [
  { id: "upi", label: "UPI", icon: Smartphone, desc: "Google Pay, PhonePe, Paytm" },
  { id: "card", label: "Credit / Debit Card", icon: CreditCard, desc: "Visa, Mastercard, RuPay" },
  { id: "netbanking", label: "Net Banking", icon: Building2, desc: "All major banks" },
];

const Payment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const amount = searchParams.get("amount") || "0";
  const vehicleName = searchParams.get("vehicle") || "Vehicle";
  const days = searchParams.get("days") || "1";

  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePay = () => {
    if (method === "upi" && !upiId) {
      toast({ title: "Enter UPI ID", variant: "destructive" });
      return;
    }
    if (method === "card" && (!cardNumber || !cardExpiry || !cardCvv)) {
      toast({ title: "Fill all card details", variant: "destructive" });
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center animate-fade-in max-w-md mx-auto px-4">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-palm/10">
            <Check className="h-10 w-10 text-palm" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">Payment Successful!</h1>
          <p className="mt-3 text-muted-foreground">
            Your booking for <span className="font-semibold text-foreground">{vehicleName}</span> has been confirmed.
            ₹{amount} has been charged successfully.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Booking ID: <span className="font-mono text-foreground">RE-{Date.now().toString(36).toUpperCase()}</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button onClick={() => navigate("/dashboard")}>View My Bookings</Button>
            <Button variant="outline" onClick={() => navigate("/vehicles")}>Browse More Vehicles</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <Button variant="ghost" className="mb-4 gap-1 text-muted-foreground" onClick={() => navigate(-1)}>
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>

        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">Complete Payment</h1>
        <p className="text-muted-foreground mt-1">Secure checkout for your vehicle rental</p>

        {/* Order Summary */}
        <div className="mt-6 rounded-xl border bg-card p-5 shadow-sm">
          <h3 className="font-display font-semibold text-foreground mb-3">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>{vehicleName} × {days} days</span>
              <span className="text-foreground font-medium">₹{amount}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Platform fee</span>
              <span className="text-foreground font-medium">₹0</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-semibold text-foreground text-base">
              <span>Total</span>
              <span>₹{amount}</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="mt-6">
          <h3 className="font-display font-semibold text-foreground mb-3">Payment Method</h3>
          <div className="space-y-3">
            {paymentMethods.map((pm) => (
              <button
                key={pm.id}
                onClick={() => setMethod(pm.id)}
                className={`flex w-full items-center gap-4 rounded-xl border p-4 transition-all ${
                  method === pm.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-card hover:border-primary/40"
                }`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${method === pm.id ? "bg-primary/10" : "bg-muted"}`}>
                  <pm.icon className={`h-5 w-5 ${method === pm.id ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground text-sm">{pm.label}</p>
                  <p className="text-xs text-muted-foreground">{pm.desc}</p>
                </div>
                {method === pm.id && (
                  <div className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Details */}
        <div className="mt-6 rounded-xl border bg-card p-5 shadow-sm">
          {method === "upi" && (
            <div>
              <label className="text-sm font-medium text-foreground">UPI ID</label>
              <input
                type="text"
                placeholder="yourname@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>
          )}
          {method === "card" && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").replace(/(\d{4})/g, "$1 ").trim())}
                  className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm text-foreground font-mono placeholder:text-muted-foreground"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Expiry</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm text-foreground font-mono placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">CVV</label>
                  <input
                    type="password"
                    placeholder="•••"
                    maxLength={3}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm text-foreground font-mono placeholder:text-muted-foreground"
                  />
                </div>
              </div>
            </div>
          )}
          {method === "netbanking" && (
            <div>
              <label className="text-sm font-medium text-foreground">Select Bank</label>
              <select className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm text-foreground">
                <option>State Bank of India</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
                <option>Kotak Mahindra Bank</option>
                <option>Punjab National Bank</option>
              </select>
            </div>
          )}
        </div>

        <Button className="mt-6 w-full text-base" size="lg" onClick={handlePay} disabled={processing}>
          {processing ? "Processing Payment..." : `Pay ₹${amount}`}
        </Button>

        <p className="mt-4 flex items-center justify-center gap-1 text-xs text-muted-foreground">
          <Shield className="h-3.5 w-3.5" /> 256-bit SSL encrypted • Mock payment for demo
        </p>
      </div>
    </div>
  );
};

export default Payment;
