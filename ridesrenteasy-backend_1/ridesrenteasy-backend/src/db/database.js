const Database = require("better-sqlite3");
const path = require("path");
require("dotenv").config();

const DB_PATH = process.env.DB_PATH || "./ridesrenteasy.db";

let db;

function getDb() {
  if (!db) {
    db = new Database(path.resolve(DB_PATH));
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initSchema();
  }
  return db;
}

function initSchema() {
  db.exec(`
    -- Users table
    CREATE TABLE IF NOT EXISTS users (
      id          TEXT PRIMARY KEY,
      email       TEXT UNIQUE NOT NULL,
      password    TEXT NOT NULL,
      full_name   TEXT NOT NULL,
      phone       TEXT,
      avatar_url  TEXT,
      role        TEXT NOT NULL DEFAULT 'user',  -- 'user' | 'admin'
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Vehicles table
    CREATE TABLE IF NOT EXISTS vehicles (
      id              TEXT PRIMARY KEY,
      name            TEXT NOT NULL,
      type            TEXT NOT NULL,   -- scooty | bike | car | suv
      price_per_day   REAL NOT NULL,
      fuel_type       TEXT NOT NULL,   -- petrol | diesel | electric
      transmission    TEXT NOT NULL,   -- manual | automatic
      seats           INTEGER NOT NULL,
      rating          REAL NOT NULL DEFAULT 4.0,
      reviews         INTEGER NOT NULL DEFAULT 0,
      image_url       TEXT,
      provider_id     TEXT NOT NULL,
      provider_name   TEXT NOT NULL,
      location        TEXT NOT NULL,
      available       INTEGER NOT NULL DEFAULT 1,  -- 0 | 1
      deposit         REAL NOT NULL,
      description     TEXT,
      features        TEXT,            -- JSON array stored as string
      created_at      TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Bookings table
    CREATE TABLE IF NOT EXISTS bookings (
      id            TEXT PRIMARY KEY,
      user_id       TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      vehicle_id    TEXT NOT NULL REFERENCES vehicles(id),
      vehicle_name  TEXT NOT NULL,
      start_date    TEXT NOT NULL,
      end_date      TEXT NOT NULL,
      days          INTEGER NOT NULL,
      price_per_day REAL NOT NULL,
      total_price   REAL NOT NULL,
      deposit       REAL NOT NULL DEFAULT 0,
      status        TEXT NOT NULL DEFAULT 'confirmed', -- confirmed | cancelled | completed
      payment_method TEXT,
      payment_id    TEXT,
      created_at    TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Reviews table
    CREATE TABLE IF NOT EXISTS reviews (
      id          TEXT PRIMARY KEY,
      user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      vehicle_id  TEXT NOT NULL REFERENCES vehicles(id),
      booking_id  TEXT NOT NULL REFERENCES bookings(id),
      rating      INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
      comment     TEXT,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

module.exports = { getDb };
