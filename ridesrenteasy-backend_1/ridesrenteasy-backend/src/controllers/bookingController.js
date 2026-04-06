const { v4: uuidv4 } = require("uuid");
const { getDb } = require("../db/database");

function parseBooking(row) {
  return row;
}

// GET /api/bookings  — user's own bookings
function getUserBookings(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const db = getDb();

    const conditions = ["b.user_id = ?"];
    const params = [req.user.id];

    if (status) { conditions.push("b.status = ?"); params.push(status); }

    const where = `WHERE ${conditions.join(" AND ")}`;
    const offset = (Number(page) - 1) * Number(limit);

    const total = db.prepare(`SELECT COUNT(*) as count FROM bookings b ${where}`).get(...params).count;
    const rows = db.prepare(`
      SELECT b.*, v.image_url, v.type, v.location, v.fuel_type, v.transmission, v.seats
      FROM bookings b
      LEFT JOIN vehicles v ON b.vehicle_id = v.id
      ${where}
      ORDER BY b.created_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, Number(limit), offset);

    res.json({
      data: rows.map(parseBooking),
      pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) },
    });
  } catch (err) {
    console.error("getUserBookings error:", err);
    res.status(500).json({ error: "Server error." });
  }
}

// GET /api/bookings/:id
function getBookingById(req, res) {
  try {
    const db = getDb();
    const row = db.prepare(`
      SELECT b.*, v.image_url, v.type, v.location, v.fuel_type, v.transmission, v.features
      FROM bookings b
      LEFT JOIN vehicles v ON b.vehicle_id = v.id
      WHERE b.id = ? AND b.user_id = ?
    `).get(req.params.id, req.user.id);

    if (!row) return res.status(404).json({ error: "Booking not found." });
    res.json({ data: row });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// POST /api/bookings  — create a booking
function createBooking(req, res) {
  try {
    const { vehicle_id, start_date, end_date, payment_method, payment_id } = req.body;

    if (!vehicle_id || !start_date || !end_date) {
      return res.status(400).json({ error: "vehicle_id, start_date and end_date are required." });
    }

    const start = new Date(start_date);
    const end = new Date(end_date);
    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: "Invalid dates." });
    }
    if (end <= start) {
      return res.status(400).json({ error: "end_date must be after start_date." });
    }

    const db = getDb();
    const vehicle = db.prepare("SELECT * FROM vehicles WHERE id = ?").get(vehicle_id);
    if (!vehicle) return res.status(404).json({ error: "Vehicle not found." });
    if (!vehicle.available) return res.status(409).json({ error: "Vehicle is not available." });

    // Check for overlapping confirmed bookings
    const overlap = db.prepare(`
      SELECT id FROM bookings
      WHERE vehicle_id = ? AND status = 'confirmed'
        AND NOT (end_date <= ? OR start_date >= ?)
    `).get(vehicle_id, start_date, end_date);

    if (overlap) {
      return res.status(409).json({ error: "Vehicle is already booked for selected dates." });
    }

    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const total_price = days * vehicle.price_per_day;
    const id = uuidv4();
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO bookings
        (id, user_id, vehicle_id, vehicle_name, start_date, end_date, days, price_per_day, total_price, deposit, status, payment_method, payment_id, created_at, updated_at)
      VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?, ?, ?)
    `).run(id, req.user.id, vehicle_id, vehicle.name, start_date, end_date, days, vehicle.price_per_day, total_price, vehicle.deposit, payment_method || null, payment_id || null, now, now);

    const booking = db.prepare("SELECT * FROM bookings WHERE id = ?").get(id);
    res.status(201).json({
      message: "Booking confirmed! 🎉",
      data: booking,
    });
  } catch (err) {
    console.error("createBooking error:", err);
    res.status(500).json({ error: "Server error." });
  }
}

// PATCH /api/bookings/:id/cancel
function cancelBooking(req, res) {
  try {
    const db = getDb();
    const booking = db.prepare("SELECT * FROM bookings WHERE id = ? AND user_id = ?").get(req.params.id, req.user.id);

    if (!booking) return res.status(404).json({ error: "Booking not found." });
    if (booking.status !== "confirmed") {
      return res.status(409).json({ error: `Cannot cancel a booking with status '${booking.status}'.` });
    }

    db.prepare(
      "UPDATE bookings SET status = 'cancelled', updated_at = datetime('now') WHERE id = ?"
    ).run(req.params.id);

    res.json({ message: "Booking cancelled.", data: { ...booking, status: "cancelled" } });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// GET /api/admin/bookings  (admin only)
function getAllBookings(req, res) {
  try {
    const { status, page = 1, limit = 30 } = req.query;
    const db = getDb();

    const conditions = [];
    const params = [];
    if (status) { conditions.push("b.status = ?"); params.push(status); }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const offset = (Number(page) - 1) * Number(limit);

    const total = db.prepare(`SELECT COUNT(*) as count FROM bookings b ${where}`).get(...params).count;
    const rows = db.prepare(`
      SELECT b.*, u.email, u.full_name, v.image_url, v.type, v.location
      FROM bookings b
      LEFT JOIN users u ON b.user_id = u.id
      LEFT JOIN vehicles v ON b.vehicle_id = v.id
      ${where}
      ORDER BY b.created_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, Number(limit), offset);

    res.json({
      data: rows,
      pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

module.exports = { getUserBookings, getBookingById, createBooking, cancelBooking, getAllBookings };
