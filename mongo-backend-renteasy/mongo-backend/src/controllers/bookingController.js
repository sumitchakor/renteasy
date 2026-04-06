const { v4: uuidv4 } = require("uuid");
const { getDb } = require("../db/database");

async function getUserBookings(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const db = getDb();
    const query = { userId: req.user.id };
    if (status) query.status = status;
    const skip = (Number(page) - 1) * Number(limit);
    const total = await db.collection("bookings").countDocuments(query);
    const bookings = await db.collection("bookings").find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).toArray();
    res.json({ data: bookings, pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) } });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function getBookingById(req, res) {
  try {
    const db = getDb();
    const booking = await db.collection("bookings").findOne({ id: req.params.id, userId: req.user.id });
    if (!booking) return res.status(404).json({ error: "Booking not found." });
    res.json({ data: booking });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function createBooking(req, res) {
  try {
    const { vehicle_id, start_date, end_date, payment_method, payment_id } = req.body;
    if (!vehicle_id || !start_date || !end_date) return res.status(400).json({ error: "vehicle_id, start_date and end_date are required." });
    const db = getDb();
    const vehicle = await db.collection("vehicles").findOne({ id: vehicle_id });
    if (!vehicle) return res.status(404).json({ error: "Vehicle not found." });
    if (!vehicle.available) return res.status(409).json({ error: "Vehicle is not available." });
    const start = new Date(start_date); const end = new Date(end_date);
    if (end <= start) return res.status(400).json({ error: "end_date must be after start_date." });
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const booking = { id: uuidv4(), userId: req.user.id, vehicleId: vehicle_id, vehicleName: vehicle.name, startDate: start_date, endDate: end_date, days, pricePerDay: vehicle.pricePerDay, totalPrice: days * vehicle.pricePerDay, deposit: vehicle.deposit, status: "confirmed", paymentMethod: payment_method || null, paymentId: payment_id || null, createdAt: new Date() };
    await db.collection("bookings").insertOne(booking);
    res.status(201).json({ message: "Booking confirmed! 🎉", data: booking });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function cancelBooking(req, res) {
  try {
    const db = getDb();
    const booking = await db.collection("bookings").findOne({ id: req.params.id, userId: req.user.id });
    if (!booking) return res.status(404).json({ error: "Booking not found." });
    if (booking.status !== "confirmed") return res.status(409).json({ error: "Cannot cancel this booking." });
    await db.collection("bookings").updateOne({ id: req.params.id }, { $set: { status: "cancelled" } });
    res.json({ message: "Booking cancelled.", data: { ...booking, status: "cancelled" } });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function getAllBookings(req, res) {
  try {
    const db = getDb();
    const bookings = await db.collection("bookings").find({}).sort({ createdAt: -1 }).toArray();
    res.json({ data: bookings });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

module.exports = { getUserBookings, getBookingById, createBooking, cancelBooking, getAllBookings };
