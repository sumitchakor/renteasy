const { MongoClient } = require("mongodb");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "ridesrenteasy";

let db;
let client;

async function connectDB() {
  if (db) return db;
  client = new MongoClient(MONGO_URI);
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`✅ MongoDB connected → ${DB_NAME}`);
  return db;
}

function getDb() {
  if (!db) throw new Error("DB not connected! Call connectDB() first.");
  return db;
}

module.exports = { connectDB, getDb };
