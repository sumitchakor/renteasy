export type VehicleType = "scooty" | "bike" | "car" | "suv";
export type FuelType = "petrol" | "diesel" | "electric";
export type TransmissionType = "manual" | "automatic";

export interface Destination {
  name: string;
  lat: number;
  lng: number;
  label: string;
}

export const destinations: Destination[] = [
  { name: "Goa", lat: 15.2993, lng: 74.124, label: "🏖️ Goa" },
  { name: "Manali", lat: 32.2432, lng: 77.1892, label: "🏔️ Manali" },
  { name: "Jaipur", lat: 26.9124, lng: 75.7873, label: "🏰 Jaipur" },
  { name: "Pondicherry", lat: 11.9416, lng: 79.8083, label: "🌊 Pondicherry" },
  { name: "Udaipur", lat: 24.5854, lng: 73.7125, label: "🏯 Udaipur" },
  { name: "Rishikesh", lat: 30.0869, lng: 78.2676, label: "🧘 Rishikesh" },
  { name: "Ooty", lat: 11.4102, lng: 76.6950, label: "🌿 Ooty" },
  { name: "Leh", lat: 34.1526, lng: 77.5771, label: "⛰️ Leh" },
  { name: "Munnar", lat: 10.0889, lng: 77.0595, label: "🍃 Munnar" },
  { name: "Coorg", lat: 12.3375, lng: 75.8069, label: "☕ Coorg" },
  { name: "Shimla", lat: 31.1048, lng: 77.1734, label: "❄️ Shimla" },
];

export interface PickupPoint {
  id: string;
  name: string;
  address: string;
  landmark: string;
}

export const pickupPoints: Record<string, PickupPoint[]> = {
  Goa: [
    { id: "goa-1", name: "Baga Beach", address: "Baga Beach Road, North Goa", landmark: "Near Britto's Restaurant" },
    { id: "goa-2", name: "Panaji City Center", address: "MG Road, Panaji, Goa", landmark: "Near Azad Maidan" },
    { id: "goa-3", name: "Calangute Market", address: "Calangute Market Area, North Goa", landmark: "Opposite Calangute Bus Stand" },
  ],
  Manali: [
    { id: "manali-1", name: "Manali Bus Stand", address: "Old Manali Road, Manali", landmark: "Main Bus Terminal" },
    { id: "manali-2", name: "Mall Road", address: "Mall Road, Manali, HP", landmark: "Near Hadimba Temple Gate" },
    { id: "manali-3", name: "Solang Valley Entry", address: "Solang Valley Road, Manali", landmark: "Near Gondola Ticket Counter" },
  ],
  Jaipur: [
    { id: "jaipur-1", name: "Hawa Mahal", address: "Badi Choupad, Jaipur", landmark: "Opposite Hawa Mahal" },
    { id: "jaipur-2", name: "Jaipur Railway Station", address: "Station Road, Jaipur", landmark: "Outside Exit Gate 1" },
    { id: "jaipur-3", name: "Amber Fort Road", address: "Devisinghpura, Jaipur", landmark: "Near Amber Fort Ticket Counter" },
  ],
  Shimla: [
    { id: "shimla-1", name: "Mall Road", address: "The Mall, Shimla", landmark: "Near Gaiety Theatre" },
    { id: "shimla-2", name: "Shimla Bus Stand", address: "Cart Road, Shimla", landmark: "HRTC Main Bus Stand" },
    { id: "shimla-3", name: "Kufri Road", address: "Kufri Highway, Shimla", landmark: "Near Kufri Fun World Entry" },
  ],
};export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  pricePerDay: number;
  fuelType: FuelType;
  transmission: TransmissionType;
  seats: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  providerId: string;
  providerName: string;
  location: string;
  available: boolean;
  deposit: number;
  description: string;
  features: string[];
}

export interface Booking {
  id: string;
  vehicleId: string;
  vehicleName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: "confirmed" | "cancelled" | "completed";
  createdAt: string;
}

export const vehicles: Vehicle[] = [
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

export const dummyBookings: Booking[] = [
  { id: "b1", vehicleId: "v1", vehicleName: "Honda Activa 6G", startDate: "2026-03-10", endDate: "2026-03-14", totalPrice: 1400, status: "confirmed", createdAt: "2026-02-25" },
  { id: "b2", vehicleId: "v3", vehicleName: "Maruti Swift", startDate: "2026-02-15", endDate: "2026-02-18", totalPrice: 4500, status: "completed", createdAt: "2026-02-10" },
];
