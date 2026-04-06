const { getDb } = require("../db/database");
const { v4: uuidv4 } = require("uuid");

function parseVehicle(row) {
  if (!row) return null;
  return {
    ...row,
    available: row.available === 1,
    features: row.features ? JSON.parse(row.features) : [],
  };
}

// GET /api/vehicles
// Query params: location, type, fuelType, transmission, minPrice, maxPrice, seats, available
function getVehicles(req, res) {
  try {
    const {
      location, type, fuelType, transmission,
      minPrice, maxPrice, seats, available,
      sort = "rating_desc", page = 1, limit = 20,
    } = req.query;

    const db = getDb();
    const conditions = [];
    const params = [];

    if (location) { conditions.push("LOWER(location) = LOWER(?)"); params.push(location); }
    if (type) { conditions.push("type = ?"); params.push(type); }
    if (fuelType) { conditions.push("fuel_type = ?"); params.push(fuelType); }
    if (transmission) { conditions.push("transmission = ?"); params.push(transmission); }
    if (minPrice) { conditions.push("price_per_day >= ?"); params.push(Number(minPrice)); }
    if (maxPrice) { conditions.push("price_per_day <= ?"); params.push(Number(maxPrice)); }
    if (seats) { conditions.push("seats >= ?"); params.push(Number(seats)); }
    if (available !== undefined) { conditions.push("available = ?"); params.push(available === "true" ? 1 : 0); }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const sortMap = {
      rating_desc: "rating DESC",
      price_asc: "price_per_day ASC",
      price_desc: "price_per_day DESC",
      reviews_desc: "reviews DESC",
    };
    const orderBy = sortMap[sort] || "rating DESC";

    const offset = (Number(page) - 1) * Number(limit);
    const total = db.prepare(`SELECT COUNT(*) as count FROM vehicles ${where}`).get(...params).count;
    const rows = db.prepare(
      `SELECT * FROM vehicles ${where} ORDER BY ${orderBy} LIMIT ? OFFSET ?`
    ).all(...params, Number(limit), offset);

    res.json({
      data: rows.map(parseVehicle),
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    console.error("getVehicles error:", err);
    res.status(500).json({ error: "Server error." });
  }
}

// GET /api/vehicles/:id
function getVehicleById(req, res) {
  try {
    const db = getDb();
    const row = db.prepare("SELECT * FROM vehicles WHERE id = ?").get(req.params.id);
    if (!row) return res.status(404).json({ error: "Vehicle not found." });
    res.json({ data: parseVehicle(row) });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// GET /api/vehicles/locations — unique locations list
function getLocations(req, res) {
  try {
    const db = getDb();
    const rows = db.prepare("SELECT DISTINCT location FROM vehicles ORDER BY location").all();
    res.json({ data: rows.map((r) => r.location) });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// POST /api/vehicles  (admin only)
function createVehicle(req, res) {
  try {
    const {
      name, type, price_per_day, fuel_type, transmission, seats,
      image_url, provider_id, provider_name, location, deposit, description, features,
    } = req.body;

    if (!name || !type || !price_per_day || !location) {
      return res.status(400).json({ error: "name, type, price_per_day, location are required." });
    }

    const db = getDb();
    const id = uuidv4();
    db.prepare(`
      INSERT INTO vehicles
        (id, name, type, price_per_day, fuel_type, transmission, seats, image_url, provider_id, provider_name, location, available, deposit, description, features)
      VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
    `).run(id, name, type, price_per_day, fuel_type, transmission, seats || 2, image_url, provider_id, provider_name, location, deposit || 0, description, JSON.stringify(features || []));

    const vehicle = db.prepare("SELECT * FROM vehicles WHERE id = ?").get(id);
    res.status(201).json({ data: parseVehicle(vehicle) });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// PATCH /api/vehicles/:id  (admin only)
function updateVehicle(req, res) {
  try {
    const db = getDb();
    const existing = db.prepare("SELECT * FROM vehicles WHERE id = ?").get(req.params.id);
    if (!existing) return res.status(404).json({ error: "Vehicle not found." });

    const fields = ["name", "type", "price_per_day", "fuel_type", "transmission", "seats",
                    "image_url", "provider_id", "provider_name", "location", "deposit", "description"];
    const updates = [];
    const params = [];

    for (const f of fields) {
      if (req.body[f] !== undefined) {
        updates.push(`${f} = ?`);
        params.push(req.body[f]);
      }
    }
    if (req.body.available !== undefined) { updates.push("available = ?"); params.push(req.body.available ? 1 : 0); }
    if (req.body.features !== undefined) { updates.push("features = ?"); params.push(JSON.stringify(req.body.features)); }

    if (!updates.length) return res.status(400).json({ error: "No fields to update." });

    params.push(req.params.id);
    db.prepare(`UPDATE vehicles SET ${updates.join(", ")} WHERE id = ?`).run(...params);
    const updated = db.prepare("SELECT * FROM vehicles WHERE id = ?").get(req.params.id);
    res.json({ data: parseVehicle(updated) });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// DELETE /api/vehicles/:id  (admin only)
function deleteVehicle(req, res) {
  try {
    const db = getDb();
    const existing = db.prepare("SELECT id FROM vehicles WHERE id = ?").get(req.params.id);
    if (!existing) return res.status(404).json({ error: "Vehicle not found." });
    db.prepare("DELETE FROM vehicles WHERE id = ?").run(req.params.id);
    res.json({ message: "Vehicle deleted." });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

module.exports = { getVehicles, getVehicleById, getLocations, createVehicle, updateVehicle, deleteVehicle };
