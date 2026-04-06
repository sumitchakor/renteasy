/**
 * Seed script — run once with: node src/db/seed.js
 * Populates the database with all vehicles from the frontend data.
 */

require("dotenv").config();
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");
const { getDb } = require("./database");

const db = getDb();

const vehicles = [
  // GOA
  { id: "v1", name: "Honda Activa 6G", type: "scooty", pricePerDay: 350, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.5, reviews: 128, imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop", providerId: "p1", providerName: "Goa Wheels", location: "Goa", available: true, deposit: 1000, description: "Perfect for beach hopping and exploring narrow Goan lanes.", features: ["Helmet included", "Full insurance", "24/7 roadside assistance", "Free delivery"] },
  { id: "v2", name: "Royal Enfield Classic 350", type: "bike", pricePerDay: 800, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.7, reviews: 95, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p2", providerName: "Beach Riders", location: "Goa", available: true, deposit: 3000, description: "Iconic cruiser bike perfect for long coastal rides.", features: ["Helmet included", "Full insurance", "Panniers available", "GPS mount"] },
  { id: "v3", name: "Maruti Swift", type: "car", pricePerDay: 1500, fuelType: "petrol", transmission: "manual", seats: 5, rating: 4.3, reviews: 210, imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=600&h=400&fit=crop", providerId: "p1", providerName: "Goa Wheels", location: "Goa", available: true, deposit: 5000, description: "Compact and fuel-efficient car ideal for city drives.", features: ["AC", "Bluetooth", "Full insurance", "Spare tire"] },
  { id: "v4", name: "Hyundai Creta", type: "suv", pricePerDay: 2500, fuelType: "diesel", transmission: "automatic", seats: 5, rating: 4.8, reviews: 67, imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop", providerId: "p3", providerName: "Premium Rides Goa", location: "Goa", available: true, deposit: 8000, description: "Premium SUV. Perfect for off-road adventures and family trips.", features: ["AC", "Sunroof", "Full insurance", "GPS navigation", "Baby seat available"] },
  { id: "v5", name: "TVS Jupiter", type: "scooty", pricePerDay: 300, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.4, reviews: 156, imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop", providerId: "p2", providerName: "Beach Riders", location: "Goa", available: true, deposit: 800, description: "Lightweight and comfortable scooty with great mileage.", features: ["Helmet included", "Full insurance", "Mobile charger", "Under-seat storage"] },
  { id: "v6", name: "Mahindra Thar", type: "suv", pricePerDay: 3500, fuelType: "diesel", transmission: "manual", seats: 4, rating: 4.9, reviews: 43, imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop", providerId: "p3", providerName: "Premium Rides Goa", location: "Goa", available: false, deposit: 10000, description: "The ultimate adventure vehicle. Convertible top, 4x4 for beach thrills.", features: ["4WD", "Convertible top", "Full insurance", "Adventure kit", "GPS navigation"] },
  { id: "v7", name: "Honda Dio", type: "scooty", pricePerDay: 320, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.3, reviews: 89, imageUrl: "https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=600&h=400&fit=crop", providerId: "p1", providerName: "Goa Wheels", location: "Goa", available: true, deposit: 900, description: "Sporty and stylish scooty with great pickup.", features: ["Helmet included", "Full insurance", "USB charger", "LED headlamp"] },
  { id: "v8", name: "Hyundai i20", type: "car", pricePerDay: 1800, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.6, reviews: 112, imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop", providerId: "p2", providerName: "Beach Riders", location: "Goa", available: true, deposit: 6000, description: "Premium hatchback with sunroof and connected car features.", features: ["AC", "Sunroof", "Bluetooth", "Full insurance", "Reverse camera"] },
  // MANALI
  { id: "v9", name: "Royal Enfield Himalayan", type: "bike", pricePerDay: 1200, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.8, reviews: 78, imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop", providerId: "p4", providerName: "Mountain Riders", location: "Manali", available: true, deposit: 5000, description: "Built for the mountains. Perfect for Rohtang and Leh highway adventures.", features: ["Helmet included", "Full insurance", "Saddlebags", "GPS mount"] },
  { id: "v10", name: "Maruti Jimny", type: "suv", pricePerDay: 3000, fuelType: "petrol", transmission: "automatic", seats: 4, rating: 4.7, reviews: 34, imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop", providerId: "p4", providerName: "Mountain Riders", location: "Manali", available: true, deposit: 8000, description: "Compact 4x4 SUV perfect for narrow mountain roads.", features: ["4WD", "AC", "Full insurance", "Snow chains available"] },
  { id: "v11", name: "Honda Activa 125", type: "scooty", pricePerDay: 400, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.2, reviews: 45, imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop", providerId: "p4", providerName: "Mountain Riders", location: "Manali", available: true, deposit: 1200, description: "Powerful scooty for hill station exploration.", features: ["Helmet included", "Full insurance", "Free delivery"] },
  // JAIPUR
  { id: "v12", name: "Maruti Dzire", type: "car", pricePerDay: 1400, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.5, reviews: 189, imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=400&fit=crop", providerId: "p5", providerName: "Pink City Rides", location: "Jaipur", available: true, deposit: 4000, description: "Comfortable sedan for exploring Jaipur's forts and palaces.", features: ["AC", "Bluetooth", "Full insurance", "GPS navigation"] },
  { id: "v13", name: "TVS NTorq", type: "scooty", pricePerDay: 380, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.4, reviews: 67, imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop", providerId: "p5", providerName: "Pink City Rides", location: "Jaipur", available: true, deposit: 1000, description: "Sporty scooty with navigation display. Great for city sightseeing.", features: ["Helmet included", "Full insurance", "Navigation display", "USB charger"] },
  { id: "v14", name: "Toyota Innova", type: "suv", pricePerDay: 2800, fuelType: "diesel", transmission: "automatic", seats: 7, rating: 4.6, reviews: 92, imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop", providerId: "p5", providerName: "Pink City Rides", location: "Jaipur", available: true, deposit: 7000, description: "Spacious MPV for family trips around Rajasthan.", features: ["AC", "7-seater", "Full insurance", "GPS navigation", "Driver available"] },
  // PONDICHERRY
  { id: "v15", name: "Vespa SXL 150", type: "scooty", pricePerDay: 450, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.6, reviews: 56, imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop", providerId: "p6", providerName: "Pondy Rentals", location: "Pondicherry", available: true, deposit: 1500, description: "Stylish Italian scooter for the French Quarter vibes.", features: ["Helmet included", "Full insurance", "Free delivery", "Lock included"] },
  { id: "v16", name: "KTM Duke 200", type: "bike", pricePerDay: 900, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.5, reviews: 41, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p6", providerName: "Pondy Rentals", location: "Pondicherry", available: true, deposit: 3500, description: "Sporty naked bike for adrenaline junkies along ECR.", features: ["Helmet included", "Full insurance", "Riding gloves", "GPS mount"] },
  // UDAIPUR
  { id: "v17", name: "Maruti Baleno", type: "car", pricePerDay: 1600, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.4, reviews: 78, imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop", providerId: "p7", providerName: "Lake City Motors", location: "Udaipur", available: true, deposit: 5000, description: "Premium hatchback for touring the City of Lakes.", features: ["AC", "Bluetooth", "Full insurance", "Reverse camera"] },
  { id: "v18", name: "Honda Activa 6G", type: "scooty", pricePerDay: 330, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.3, reviews: 112, imageUrl: "https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=600&h=400&fit=crop", providerId: "p7", providerName: "Lake City Motors", location: "Udaipur", available: true, deposit: 900, description: "Reliable scooty for exploring Udaipur's narrow old city streets.", features: ["Helmet included", "Full insurance", "Free delivery"] },
  // RISHIKESH
  { id: "v19", name: "Royal Enfield Meteor 350", type: "bike", pricePerDay: 850, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.6, reviews: 63, imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop", providerId: "p8", providerName: "Ganges Riders", location: "Rishikesh", available: true, deposit: 3000, description: "Comfortable cruiser for scenic rides along the Ganges.", features: ["Helmet included", "Full insurance", "Saddlebags", "Phone mount"] },
  { id: "v20", name: "Tata Nexon", type: "suv", pricePerDay: 2200, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.5, reviews: 47, imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop", providerId: "p8", providerName: "Ganges Riders", location: "Rishikesh", available: true, deposit: 6000, description: "5-star safety rated compact SUV for mountain road trips.", features: ["AC", "Sunroof", "Full insurance", "GPS navigation"] },
  // OOTY
  { id: "v21", name: "Maruti Alto K10", type: "car", pricePerDay: 1000, fuelType: "petrol", transmission: "manual", seats: 4, rating: 4.1, reviews: 134, imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=400&fit=crop", providerId: "p9", providerName: "Nilgiri Wheels", location: "Ooty", available: true, deposit: 3000, description: "Budget-friendly car perfect for Ooty's hairpin bends.", features: ["AC", "Full insurance", "Spare tire", "Hill hold assist"] },
  { id: "v22", name: "TVS Jupiter", type: "scooty", pricePerDay: 280, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.2, reviews: 89, imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop", providerId: "p9", providerName: "Nilgiri Wheels", location: "Ooty", available: true, deposit: 700, description: "Lightweight scooty for tea garden exploration.", features: ["Helmet included", "Full insurance", "Rain cover"] },
  // LEH
  { id: "v23", name: "Royal Enfield Himalayan 450", type: "bike", pricePerDay: 1500, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.9, reviews: 120, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p10", providerName: "Ladakh Expeditions", location: "Leh", available: true, deposit: 7000, description: "The ultimate adventure bike for Khardung La and Pangong Lake.", features: ["Helmet included", "Full insurance", "Panniers", "Toolkit", "Oxygen can"] },
  { id: "v24", name: "Mahindra Scorpio N", type: "suv", pricePerDay: 3200, fuelType: "diesel", transmission: "manual", seats: 7, rating: 4.7, reviews: 38, imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop", providerId: "p10", providerName: "Ladakh Expeditions", location: "Leh", available: true, deposit: 10000, description: "Rugged SUV built for Ladakh's extreme terrain.", features: ["4WD", "AC", "7-seater", "Full insurance", "Snow chains", "First aid kit"] },
  // MUNNAR
  { id: "v25", name: "Honda Shine", type: "bike", pricePerDay: 500, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.3, reviews: 76, imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop", providerId: "p11", providerName: "Kerala Rides", location: "Munnar", available: true, deposit: 2000, description: "Reliable commuter bike for tea plantation rides.", features: ["Helmet included", "Full insurance", "Free delivery"] },
  // COORG
  { id: "v26", name: "Suzuki Access 125", type: "scooty", pricePerDay: 350, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.4, reviews: 54, imageUrl: "https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=600&h=400&fit=crop", providerId: "p12", providerName: "Kodagu Rentals", location: "Coorg", available: true, deposit: 1000, description: "Smooth ride for coffee estate hopping in Coorg.", features: ["Helmet included", "Full insurance", "USB charger", "Free delivery"] },
  { id: "v27", name: "Tata Punch", type: "suv", pricePerDay: 1800, fuelType: "petrol", transmission: "manual", seats: 5, rating: 4.5, reviews: 41, imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop", providerId: "p12", providerName: "Kodagu Rentals", location: "Coorg", available: true, deposit: 5000, description: "Micro SUV with high ground clearance for Coorg's winding roads.", features: ["AC", "Full insurance", "GPS navigation", "Rain guards"] },
  // SHIMLA
  { id: "v28", name: "Maruti Wagon R", type: "car", pricePerDay: 1200, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.3, reviews: 98, imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=600&h=400&fit=crop", providerId: "p13", providerName: "Hill Queen Rentals", location: "Shimla", available: true, deposit: 4000, description: "Tall-boy hatchback with great visibility for hill roads.", features: ["AC", "Bluetooth", "Full insurance", "Hill hold assist"] },
  { id: "v29", name: "Bajaj Pulsar 150", type: "bike", pricePerDay: 600, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.2, reviews: 67, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p13", providerName: "Hill Queen Rentals", location: "Shimla", available: true, deposit: 2500, description: "Sporty commuter bike for Shimla-Kufri rides.", features: ["Helmet included", "Full insurance", "Phone mount"] },
];

const insertVehicle = db.prepare(`
  INSERT OR REPLACE INTO vehicles
    (id, name, type, price_per_day, fuel_type, transmission, seats, rating, reviews, image_url, provider_id, provider_name, location, available, deposit, description, features)
  VALUES
    (@id, @name, @type, @pricePerDay, @fuelType, @transmission, @seats, @rating, @reviews, @imageUrl, @providerId, @providerName, @location, @available, @deposit, @description, @features)
`);

const seedVehicles = db.transaction(() => {
  for (const v of vehicles) {
    insertVehicle.run({
      ...v,
      available: v.available ? 1 : 0,
      features: JSON.stringify(v.features),
    });
  }
});

// Create a demo admin user
async function seedAdmin() {
  const hash = await bcrypt.hash("admin123", 10);
  const stmt = db.prepare(`
    INSERT OR IGNORE INTO users (id, email, password, full_name, role)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run(uuidv4(), "admin@ridesrenteasy.com", hash, "Admin User", "admin");
}

// Create a demo regular user
async function seedDemoUser() {
  const hash = await bcrypt.hash("demo123", 10);
  const userId = uuidv4();
  db.prepare(`
    INSERT OR IGNORE INTO users (id, email, password, full_name, role)
    VALUES (?, ?, ?, ?, ?)
  `).run(userId, "demo@ridesrenteasy.com", hash, "Demo User", "user");

  // Demo bookings for this user
  const now = new Date().toISOString();
  db.prepare(`
    INSERT OR IGNORE INTO bookings
      (id, user_id, vehicle_id, vehicle_name, start_date, end_date, days, price_per_day, total_price, deposit, status, payment_method, payment_id, created_at, updated_at)
    VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    uuidv4(), userId, "v1", "Honda Activa 6G",
    "2026-03-10", "2026-03-14", 4, 350, 1400, 1000,
    "confirmed", "upi", "PAY-DEMO001", now, now
  );
  db.prepare(`
    INSERT OR IGNORE INTO bookings
      (id, user_id, vehicle_id, vehicle_name, start_date, end_date, days, price_per_day, total_price, deposit, status, payment_method, payment_id, created_at, updated_at)
    VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    uuidv4(), userId, "v3", "Maruti Swift",
    "2026-02-15", "2026-02-18", 3, 1500, 4500, 5000,
    "completed", "card", "PAY-DEMO002", now, now
  );
}

async function main() {
  console.log("🌱 Seeding vehicles...");
  seedVehicles();
  console.log(`✅ ${vehicles.length} vehicles inserted.`);

  console.log("👤 Seeding users...");
  await seedAdmin();
  await seedDemoUser();
  console.log("✅ Demo users created.");
  console.log("\nDemo credentials:");
  console.log("  Admin → admin@ridesrenteasy.com / admin123");
  console.log("  User  → demo@ridesrenteasy.com  / demo123");
  console.log("\n🎉 Seed complete!");
}

main().catch(console.error);
