const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const { getDb } = require("../db/database");

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

function safeUser(user) {
  const { password, ...rest } = user;
  return rest;
}

// POST /api/auth/register
async function register(req, res) {
  try {
    const { email, password, full_name, phone } = req.body;

    if (!email || !password || !full_name) {
      return res.status(400).json({ error: "email, password and full_name are required." });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters." });
    }

    const db = getDb();
    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email.toLowerCase());
    if (existing) {
      return res.status(409).json({ error: "Email already registered." });
    }

    const hash = await bcrypt.hash(password, 10);
    const id = uuidv4();
    db.prepare(
      "INSERT INTO users (id, email, password, full_name, phone) VALUES (?, ?, ?, ?, ?)"
    ).run(id, email.toLowerCase(), hash, full_name, phone || null);

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
    const token = signToken(user);

    res.status(201).json({
      message: "Account created successfully.",
      token,
      user: safeUser(user),
    });
  } catch (err) {
    console.error("register error:", err);
    res.status(500).json({ error: "Server error." });
  }
}

// POST /api/auth/login
async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "email and password are required." });
    }

    const db = getDb();
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = signToken(user);
    res.json({
      message: "Login successful.",
      token,
      user: safeUser(user),
    });
  } catch (err) {
    console.error("login error:", err);
    res.status(500).json({ error: "Server error." });
  }
}

// GET /api/auth/me  (requires auth)
function getMe(req, res) {
  try {
    const db = getDb();
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json({ user: safeUser(user) });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// PATCH /api/auth/me  (requires auth)
async function updateMe(req, res) {
  try {
    const { full_name, phone, avatar_url } = req.body;
    const db = getDb();
    db.prepare(
      "UPDATE users SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone), avatar_url = COALESCE(?, avatar_url), updated_at = datetime('now') WHERE id = ?"
    ).run(full_name || null, phone || null, avatar_url || null, req.user.id);

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id);
    res.json({ user: safeUser(user) });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

// POST /api/auth/change-password  (requires auth)
async function changePassword(req, res) {
  try {
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password) {
      return res.status(400).json({ error: "current_password and new_password required." });
    }
    if (new_password.length < 6) {
      return res.status(400).json({ error: "New password must be at least 6 characters." });
    }

    const db = getDb();
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id);
    const match = await bcrypt.compare(current_password, user.password);
    if (!match) return res.status(401).json({ error: "Current password is incorrect." });

    const hash = await bcrypt.hash(new_password, 10);
    db.prepare("UPDATE users SET password = ?, updated_at = datetime('now') WHERE id = ?").run(hash, req.user.id);
    res.json({ message: "Password updated successfully." });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
}

module.exports = { register, login, getMe, updateMe, changePassword };
