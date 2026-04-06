require("dotenv").config();
const { connectDB } = require("./database");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

const vehicles = [
  { id: "v1", name: "Honda Activa 6G", type: "scooty", pricePerDay: 350, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.5, reviews: 128, imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop", providerId: "p1", providerName: "Goa Wheels", location: "Goa", available: true, deposit: 1000, description: "Perfect for beach hopping and exploring narrow Goan lanes.", features: ["Helmet included", "Full insurance", "24/7 roadside assistance", "Free delivery"] },
  { id: "v2", name: "Royal Enfield Classic 350", type: "bike", pricePerDay: 800, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.7, reviews: 95, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p2", providerName: "Beach Riders", location: "Goa", available: true, deposit: 3000, description: "Iconic cruiser bike perfect for long coastal rides.", features: ["Helmet included", "Full insurance", "Panniers available", "GPS mount"] },
  { id: "v3", name: "Maruti Swift", type: "car", pricePerDay: 1500, fuelType: "petrol", transmission: "manual", seats: 5, rating: 4.3, reviews: 210, imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=600&h=400&fit=crop", providerId: "p1", providerName: "Goa Wheels", location: "Goa", available: true, deposit: 5000, description: "Compact and fuel-efficient car ideal for city drives.", features: ["AC", "Bluetooth", "Full insurance", "Spare tire"] },
  { id: "v4", name: "Hyundai Creta", type: "suv", pricePerDay: 2500, fuelType: "diesel", transmission: "automatic", seats: 5, rating: 4.8, reviews: 67, imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop", providerId: "p3", providerName: "Premium Rides Goa", location: "Goa", available: true, deposit: 8000, description: "Premium SUV for off-road adventures.", features: ["AC", "Sunroof", "Full insurance", "GPS navigation"] },
  { id: "v5", name: "TVS Jupiter", type: "scooty", pricePerDay: 300, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.4, reviews: 156, imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop", providerId: "p2", providerName: "Beach Riders", location: "Goa", available: true, deposit: 800, description: "Lightweight and comfortable scooty with great mileage.", features: ["Helmet included", "Full insurance", "Mobile charger"] },
  { id: "v6", name: "Mahindra Thar", type: "suv", pricePerDay: 3500, fuelType: "diesel", transmission: "manual", seats: 4, rating: 4.9, reviews: 43, imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop", providerId: "p3", providerName: "Premium Rides Goa", location: "Goa", available: false, deposit: 10000, description: "The ultimate adventure vehicle.", features: ["4WD", "Convertible top", "Full insurance"] },
  { id: "v7", name: "Honda Dio", type: "scooty", pricePerDay: 320, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.3, reviews: 89, imageUrl: "https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=600&h=400&fit=crop", providerId: "p1", providerName: "Goa Wheels", location: "Goa", available: true, deposit: 900, description: "Sporty and stylish scooty with great pickup.", features: ["Helmet included", "Full insurance", "USB charger"] },
  { id: "v8", name: "Hyundai i20", type: "car", pricePerDay: 1800, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.6, reviews: 112, imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop", providerId: "p2", providerName: "Beach Riders", location: "Goa", available: true, deposit: 6000, description: "Premium hatchback with sunroof.", features: ["AC", "Sunroof", "Bluetooth", "Full insurance"] },
  { id: "v9", name: "Royal Enfield Himalayan", type: "bike", pricePerDay: 1200, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.8, reviews: 78, imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop", providerId: "p4", providerName: "Mountain Riders", location: "Manali", available: true, deposit: 5000, description: "Built for the mountains.", features: ["Helmet included", "Full insurance", "Saddlebags"] },
  { id: "v10", name: "Maruti Jimny", type: "suv", pricePerDay: 3000, fuelType: "petrol", transmission: "automatic", seats: 4, rating: 4.7, reviews: 34, imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop", providerId: "p4", providerName: "Mountain Riders", location: "Manali", available: true, deposit: 8000, description: "Compact 4x4 SUV for mountain roads.", features: ["4WD", "AC", "Full insurance"] },
  { id: "v11", name: "Honda Activa 125", type: "scooty", pricePerDay: 400, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.2, reviews: 45, imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop", providerId: "p4", providerName: "Mountain Riders", location: "Manali", available: true, deposit: 1200, description: "Powerful scooty for hill station exploration.", features: ["Helmet included", "Full insurance"] },
  { id: "v12", name: "Maruti Dzire", type: "car", pricePerDay: 1400, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.5, reviews: 189, imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=400&fit=crop", providerId: "p5", providerName: "Pink City Rides", location: "Jaipur", available: true, deposit: 4000, description: "Comfortable sedan for Jaipur.", features: ["AC", "Bluetooth", "Full insurance"] },
  { id: "v13", name: "TVS NTorq", type: "scooty", pricePerDay: 380, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.4, reviews: 67, imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop", providerId: "p5", providerName: "Pink City Rides", location: "Jaipur", available: true, deposit: 1000, description: "Sporty scooty with navigation display.", features: ["Helmet included", "Full insurance", "Navigation display"] },
  { id: "v14", name: "Toyota Innova", type: "suv", pricePerDay: 2800, fuelType: "diesel", transmission: "automatic", seats: 7, rating: 4.6, reviews: 92, imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop", providerId: "p5", providerName: "Pink City Rides", location: "Jaipur", available: true, deposit: 7000, description: "Spacious MPV for family trips.", features: ["AC", "7-seater", "Full insurance"] },
  { id: "v15", name: "Vespa SXL 150", type: "scooty", pricePerDay: 450, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.6, reviews: 56, imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop", providerId: "p6", providerName: "Pondy Rentals", location: "Pondicherry", available: true, deposit: 1500, description: "Stylish Italian scooter.", features: ["Helmet included", "Full insurance"] },
  { id: "v16", name: "KTM Duke 200", type: "bike", pricePerDay: 900, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.5, reviews: 41, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p6", providerName: "Pondy Rentals", location: "Pondicherry", available: true, deposit: 3500, description: "Sporty naked bike.", features: ["Helmet included", "Full insurance"] },
  { id: "v17", name: "Maruti Baleno", type: "car", pricePerDay: 1600, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.4, reviews: 78, imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop", providerId: "p7", providerName: "Lake City Motors", location: "Udaipur", available: true, deposit: 5000, description: "Premium hatchback for Udaipur.", features: ["AC", "Bluetooth", "Full insurance"] },
  { id: "v18", name: "Honda Activa 6G", type: "scooty", pricePerDay: 330, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.3, reviews: 112, imageUrl: "https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=600&h=400&fit=crop", providerId: "p7", providerName: "Lake City Motors", location: "Udaipur", available: true, deposit: 900, description: "Reliable scooty for Udaipur.", features: ["Helmet included", "Full insurance"] },
  { id: "v19", name: "Royal Enfield Meteor 350", type: "bike", pricePerDay: 850, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.6, reviews: 63, imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop", providerId: "p8", providerName: "Ganges Riders", location: "Rishikesh", available: true, deposit: 3000, description: "Comfortable cruiser for Ganges rides.", features: ["Helmet included", "Full insurance"] },
  { id: "v20", name: "Tata Nexon", type: "suv", pricePerDay: 2200, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.5, reviews: 47, imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop", providerId: "p8", providerName: "Ganges Riders", location: "Rishikesh", available: true, deposit: 6000, description: "5-star safety rated SUV.", features: ["AC", "Sunroof", "Full insurance"] },
  { id: "v21", name: "Maruti Alto K10", type: "car", pricePerDay: 1000, fuelType: "petrol", transmission: "manual", seats: 4, rating: 4.1, reviews: 134, imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=400&fit=crop", providerId: "p9", providerName: "Nilgiri Wheels", location: "Ooty", available: true, deposit: 3000, description: "Budget-friendly car for Ooty.", features: ["AC", "Full insurance"] },
  { id: "v22", name: "TVS Jupiter", type: "scooty", pricePerDay: 280, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.2, reviews: 89, imageUrl: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop", providerId: "p9", providerName: "Nilgiri Wheels", location: "Ooty", available: true, deposit: 700, description: "Lightweight scooty for tea gardens.", features: ["Helmet included", "Full insurance"] },
  { id: "v23", name: "Royal Enfield Himalayan 450", type: "bike", pricePerDay: 1500, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.9, reviews: 120, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p10", providerName: "Ladakh Expeditions", location: "Leh", available: true, deposit: 7000, description: "Ultimate adventure bike for Ladakh.", features: ["Helmet included", "Full insurance", "Panniers"] },
  { id: "v24", name: "Mahindra Scorpio N", type: "suv", pricePerDay: 3200, fuelType: "diesel", transmission: "manual", seats: 7, rating: 4.7, reviews: 38, imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop", providerId: "p10", providerName: "Ladakh Expeditions", location: "Leh", available: true, deposit: 10000, description: "Rugged SUV for Ladakh terrain.", features: ["4WD", "AC", "7-seater", "Full insurance"] },
  { id: "v25", name: "Honda Shine", type: "bike", pricePerDay: 500, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.3, reviews: 76, imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop", providerId: "p11", providerName: "Kerala Rides", location: "Munnar", available: true, deposit: 2000, description: "Reliable bike for tea plantation rides.", features: ["Helmet included", "Full insurance"] },
  { id: "v26", name: "Suzuki Access 125", type: "scooty", pricePerDay: 350, fuelType: "petrol", transmission: "automatic", seats: 2, rating: 4.4, reviews: 54, imageUrl: "https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=600&h=400&fit=crop", providerId: "p12", providerName: "Kodagu Rentals", location: "Coorg", available: true, deposit: 1000, description: "Smooth ride for coffee estate hopping.", features: ["Helmet included", "Full insurance"] },
  { id: "v27", name: "Tata Punch", type: "suv", pricePerDay: 1800, fuelType: "petrol", transmission: "manual", seats: 5, rating: 4.5, reviews: 41, imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop", providerId: "p12", providerName: "Kodagu Rentals", location: "Coorg", available: true, deposit: 5000, description: "Micro SUV for Coorg roads.", features: ["AC", "Full insurance", "GPS navigation"] },
  { id: "v28", name: "Maruti Wagon R", type: "car", pricePerDay: 1200, fuelType: "petrol", transmission: "automatic", seats: 5, rating: 4.3, reviews: 98, imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=600&h=400&fit=crop", providerId: "p13", providerName: "Hill Queen Rentals", location: "Shimla", available: true, deposit: 4000, description: "Tall-boy hatchback for hill roads.", features: ["AC", "Bluetooth", "Full insurance"] },
  { id: "v29", name: "Bajaj Pulsar 150", type: "bike", pricePerDay: 600, fuelType: "petrol", transmission: "manual", seats: 2, rating: 4.2, reviews: 67, imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop", providerId: "p13", providerName: "Hill Queen Rentals", location: "Shimla", available: true, deposit: 2500, description: "Sporty bike for Shimla-Kufri rides.", features: ["Helmet included", "Full insurance"] },
];

async function seed() {
  const db = await connectDB();

  // Clear existing data
  await db.collection("vehicles").deleteMany({});
  await db.collection("users").deleteMany({});
  await db.collection("bookings").deleteMany({});

  // Insert vehicles
  await db.collection("vehicles").insertMany(vehicles);
  console.log(`✅ ${vehicles.length} vehicles inserted`);

  // Create indexes
  await db.collection("vehicles").createIndex({ location: 1 });
  await db.collection("vehicles").createIndex({ type: 1 });
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
  await db.collection("bookings").createIndex({ userId: 1 });

  // Create demo admin
  const adminHash = await bcrypt.hash("admin123", 10);
  await db.collection("users").insertOne({
    id: uuidv4(),
    email: "admin@ridesrenteasy.com",
    password: adminHash,
    full_name: "Admin User",
    role: "admin",
    createdAt: new Date(),
  });

  // Create demo user
  const userHash = await bcrypt.hash("demo123", 10);
  const demoUser = {
    id: uuidv4(),
    email: "demo@ridesrenteasy.com",
    password: userHash,
    full_name: "Demo User",
    role: "user",
    createdAt: new Date(),
  };
  await db.collection("users").insertOne(demoUser);

  // Demo bookings
  await db.collection("bookings").insertMany([
    {
      id: uuidv4(),
      userId: demoUser.id,
      vehicleId: "v1",
      vehicleName: "Honda Activa 6G",
      startDate: "2026-03-10",
      endDate: "2026-03-14",
      days: 4,
      pricePerDay: 350,
      totalPrice: 1400,
      deposit: 1000,
      status: "confirmed",
      paymentMethod: "upi",
      createdAt: new Date(),
    },
    {
      id: uuidv4(),
      userId: demoUser.id,
      vehicleId: "v3",
      vehicleName: "Maruti Swift",
      startDate: "2026-02-15",
      endDate: "2026-02-18",
      days: 3,
      pricePerDay: 1500,
      totalPrice: 4500,
      deposit: 5000,
      status: "completed",
      paymentMethod: "card",
      createdAt: new Date(),
    },
  ]);

  console.log("✅ Demo users and bookings created");
  console.log("\nDemo credentials:");
  console.log("  Admin → admin@ridesrenteasy.com / admin123");
  console.log("  User  → demo@ridesrenteasy.com  / demo123");
  console.log("\n🎉 MongoDB seed complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
