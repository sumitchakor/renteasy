const { v4: uuidv4 } = require("uuid");
const { getDb } = require("../db/database");

async function processPayment(req, res) {
  try {
    const { vehicle_id, start_date, end_date, payment_method, upi_id } = req.body;
    if (!vehicle_id || !start_date || !end_date || !payment_method) return res.status(400).json({ error: "All fields required." });
    const db = getDb();
    const vehicle = await db.collection("vehicles").findOne({ id: vehicle_id });
    if (!vehicle) return res.status(404).json({ error: "Vehicle not found." });
    if (!vehicle.available) return res.status(409).json({ error: "Vehicle not available." });
    if (payment_method === "upi" && !upi_id) return res.status(400).json({ error: "upi_id required." });
    const start = new Date(start_date); const end = new Date(end_date);
    if (end <= start) return res.status(400).json({ error: "end_date must be after start_date." });
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const total_price = days * vehicle.pricePerDay;
    const payment_id = `PAY-${Date.now().toString(36).toUpperCase()}`;
    const booking = { id: uuidv4(), userId: req.user.id, vehicleId: vehicle_id, vehicleName: vehicle.name, startDate: start_date, endDate: end_date, days, pricePerDay: vehicle.pricePerDay, totalPrice: total_price, deposit: vehicle.deposit, status: "confirmed", paymentMethod: payment_method, paymentId: payment_id, createdAt: new Date() };
    await db.collection("bookings").insertOne(booking);
    res.status(201).json({ message: "Payment successful! Booking confirmed. 🎉", payment: { id: payment_id, method: payment_method, amount: total_price, currency: "INR", status: "success" }, booking });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function verifyPayment(req, res) {
  try {
    const db = getDb();
    const booking = await db.collection("bookings").findOne({ paymentId: req.params.paymentId, userId: req.user.id });
    if (!booking) return res.status(404).json({ error: "Payment not found." });
    res.json({ payment: { id: booking.paymentId, method: booking.paymentMethod, amount: booking.totalPrice, currency: "INR", status: "success" }, booking });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

module.exports = { processPayment, verifyPayment };
