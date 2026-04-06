const { v4: uuidv4 } = require("uuid");
const { getDb } = require("../db/database");

/**
 * POST /api/payment/process
 *
 * Simulates payment processing and creates a booking on success.
 * In production, replace the mock logic with Razorpay / Stripe / Cashfree.
 */
async function processPayment(req, res) {
  try {
    const {
      vehicle_id,
      start_date,
      end_date,
      payment_method, // 'upi' | 'card' | 'netbanking'
      // UPI
      upi_id,
      // Card (never store raw card data in production — use a payment gateway)
      card_last4,
      // Netbanking
      bank_name,
    } = req.body;

    if (!vehicle_id || !start_date || !end_date || !payment_method) {
      return res.status(400).json({ error: "vehicle_id, start_date, end_date and payment_method are required." });
    }

    const db = getDb();
    const vehicle = db.prepare("SELECT * FROM vehicles WHERE id = ?").get(vehicle_id);
    if (!vehicle) return res.status(404).json({ error: "Vehicle not found." });
    if (!vehicle.available) return res.status(409).json({ error: "Vehicle is not available." });

    const start = new Date(start_date);
    const end = new Date(end_date);
    if (end <= start) return res.status(400).json({ error: "end_date must be after start_date." });

    // Check overlapping bookings
    const overlap = db.prepare(`
      SELECT id FROM bookings
      WHERE vehicle_id = ? AND status = 'confirmed'
        AND NOT (end_date <= ? OR start_date >= ?)
    `).get(vehicle_id, start_date, end_date);
    if (overlap) return res.status(409).json({ error: "Vehicle already booked for those dates." });

    // ── Mock payment validation ──────────────────────────────────────────────
    if (payment_method === "upi" && !upi_id) {
      return res.status(400).json({ error: "upi_id is required for UPI payments." });
    }

    // Simulate ~5% failure rate for realism (disabled by default — set MOCK_FAIL=true in .env)
    if (process.env.MOCK_FAIL === "true" && Math.random() < 0.05) {
      return res.status(402).json({ error: "Payment failed. Please try again." });
    }
    // ────────────────────────────────────────────────────────────────────────

    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const total_price = days * vehicle.price_per_day;

    // Generate a mock payment ID
    const payment_id = `PAY-${Date.now().toString(36).toUpperCase()}-${uuidv4().slice(0, 6).toUpperCase()}`;

    // Create the booking
    const bookingId = uuidv4();
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO bookings
        (id, user_id, vehicle_id, vehicle_name, start_date, end_date, days, price_per_day, total_price, deposit, status, payment_method, payment_id, created_at, updated_at)
      VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?, ?, ?)
    `).run(
      bookingId, req.user.id, vehicle_id, vehicle.name,
      start_date, end_date, days, vehicle.price_per_day, total_price, vehicle.deposit,
      payment_method, payment_id, now, now
    );

    const booking = db.prepare("SELECT * FROM bookings WHERE id = ?").get(bookingId);

    res.status(201).json({
      message: "Payment successful! Booking confirmed. 🎉",
      payment: {
        id: payment_id,
        method: payment_method,
        amount: total_price,
        currency: "INR",
        status: "success",
      },
      booking,
    });
  } catch (err) {
    console.error("processPayment error:", err);
    res.status(500).json({ error: "Server error." });
  }
}

/**
 * GET /api/payment/verify/:paymentId
 * Returns payment + booking info for a given payment ID.
 */
function verifyPayment(req, res) {
  try {
    const db = getDb();
    const booking = db
      .prepare("SELECT * FROM bookings WHERE payment_id = ? AND user_id = ?")
      .get(req.params.paymentId, req.user.id);

    if (!booking) return res.status(404).json({ error: "Payment not found." });

    res.json({
      payment: {
        id: booking.payment_id,
        method: booking.payment_method,
        amount: booking.total_price,
        currency: "INR",
        status: booking.status === "cancelled" ? "refunded" : "success",
      },
      booking,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

module.exports = { processPayment, verifyPayment };
