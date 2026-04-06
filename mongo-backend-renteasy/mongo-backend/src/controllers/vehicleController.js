const { getDb } = require("../db/database");
const { v4: uuidv4 } = require("uuid");

async function getVehicles(req, res) {
  try {
    const { location, type, fuelType, transmission, minPrice, maxPrice, seats, available, sort = "rating_desc", page = 1, limit = 20 } = req.query;
    const db = getDb();
    const query = {};
    if (location) query.location = { $regex: new RegExp(location, "i") };
    if (type) query.type = type;
    if (fuelType) query.fuelType = fuelType;
    if (transmission) query.transmission = transmission;
    if (minPrice || maxPrice) { query.pricePerDay = {}; if (minPrice) query.pricePerDay.$gte = Number(minPrice); if (maxPrice) query.pricePerDay.$lte = Number(maxPrice); }
    if (seats) query.seats = { $gte: Number(seats) };
    if (available !== undefined) query.available = available === "true";
    const sortMap = { rating_desc: { rating: -1 }, price_asc: { pricePerDay: 1 }, price_desc: { pricePerDay: -1 }, reviews_desc: { reviews: -1 } };
    const sortObj = sortMap[sort] || { rating: -1 };
    const skip = (Number(page) - 1) * Number(limit);
    const total = await db.collection("vehicles").countDocuments(query);
    const vehicles = await db.collection("vehicles").find(query).sort(sortObj).skip(skip).limit(Number(limit)).toArray();
    res.json({ data: vehicles, pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) } });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function getVehicleById(req, res) {
  try {
    const db = getDb();
    const vehicle = await db.collection("vehicles").findOne({ id: req.params.id });
    if (!vehicle) return res.status(404).json({ error: "Vehicle not found." });
    res.json({ data: vehicle });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function getLocations(req, res) {
  try {
    const db = getDb();
    const locations = await db.collection("vehicles").distinct("location");
    res.json({ data: locations.sort() });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function createVehicle(req, res) {
  try {
    const db = getDb();
    const vehicle = { id: uuidv4(), ...req.body, available: true, createdAt: new Date() };
    await db.collection("vehicles").insertOne(vehicle);
    res.status(201).json({ data: vehicle });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function updateVehicle(req, res) {
  try {
    const db = getDb();
    await db.collection("vehicles").updateOne({ id: req.params.id }, { $set: req.body });
    const vehicle = await db.collection("vehicles").findOne({ id: req.params.id });
    res.json({ data: vehicle });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function deleteVehicle(req, res) {
  try {
    const db = getDb();
    await db.collection("vehicles").deleteOne({ id: req.params.id });
    res.json({ message: "Vehicle deleted." });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

module.exports = { getVehicles, getVehicleById, getLocations, createVehicle, updateVehicle, deleteVehicle };
