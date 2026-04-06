const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const { getDb } = require("../db/database");

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
}
function safeUser(user) { const { password, _id, ...rest } = user; return rest; }

async function register(req, res) {
  try {
    const { email, password, full_name, phone } = req.body;
    if (!email || !password || !full_name) return res.status(400).json({ error: "email, password and full_name are required." });
    if (password.length < 6) return res.status(400).json({ error: "Password must be at least 6 characters." });
    const db = getDb();
    const existing = await db.collection("users").findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: "Email already registered." });
    const hash = await bcrypt.hash(password, 10);
    const user = { id: uuidv4(), email: email.toLowerCase(), password: hash, full_name, phone: phone || null, role: "user", createdAt: new Date() };
    await db.collection("users").insertOne(user);
    res.status(201).json({ message: "Account created successfully.", token: signToken(user), user: safeUser(user) });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "email and password are required." });
    const db = getDb();
    const user = await db.collection("users").findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ error: "Invalid email or password." });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid email or password." });
    res.json({ message: "Login successful.", token: signToken(user), user: safeUser(user) });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function getMe(req, res) {
  try {
    const db = getDb();
    const user = await db.collection("users").findOne({ id: req.user.id });
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json({ user: safeUser(user) });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function updateMe(req, res) {
  try {
    const { full_name, phone, avatar_url } = req.body;
    const db = getDb();
    const update = {};
    if (full_name) update.full_name = full_name;
    if (phone) update.phone = phone;
    if (avatar_url) update.avatar_url = avatar_url;
    await db.collection("users").updateOne({ id: req.user.id }, { $set: update });
    const user = await db.collection("users").findOne({ id: req.user.id });
    res.json({ user: safeUser(user) });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

async function changePassword(req, res) {
  try {
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password) return res.status(400).json({ error: "Both passwords required." });
    const db = getDb();
    const user = await db.collection("users").findOne({ id: req.user.id });
    const match = await bcrypt.compare(current_password, user.password);
    if (!match) return res.status(401).json({ error: "Current password is incorrect." });
    const hash = await bcrypt.hash(new_password, 10);
    await db.collection("users").updateOne({ id: req.user.id }, { $set: { password: hash } });
    res.json({ message: "Password updated successfully." });
  } catch (err) { res.status(500).json({ error: "Server error." }); }
}

module.exports = { register, login, getMe, updateMe, changePassword };
