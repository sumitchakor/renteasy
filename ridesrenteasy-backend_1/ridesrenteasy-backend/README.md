# RidesRentEasy — Backend API

A full REST API backend for the **RidesRentEasy** vehicle rental frontend. Built with **Node.js + Express + SQLite (better-sqlite3)**. No external database setup required — SQLite file is created automatically on first run.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Runtime | Node.js 18+ |
| Framework | Express 4 |
| Database | SQLite via `better-sqlite3` |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Security | helmet, cors, express-rate-limit |
| Logging | morgan |

---

## Quick Start

### 1. Install dependencies
```bash
cd ridesrenteasy-backend
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env
# Edit .env and set a strong JWT_SECRET
```

### 3. Seed the database
```bash
npm run seed
```
This creates the SQLite DB, inserts all 29 vehicles, and creates two demo accounts:

| Role | Email | Password |
|---|---|---|
| Admin | admin@ridesrenteasy.com | admin123 |
| User | demo@ridesrenteasy.com | demo123 |

### 4. Start the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server runs at **http://localhost:3001**

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3001` | Server port |
| `NODE_ENV` | `development` | Environment |
| `JWT_SECRET` | *(required)* | Secret key for signing JWTs |
| `JWT_EXPIRES_IN` | `7d` | Token expiry |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed frontend origin |
| `DB_PATH` | `./ridesrenteasy.db` | SQLite file path |
| `MOCK_FAIL` | `false` | Set to `true` to simulate ~5% payment failures |

---

## API Reference

### Base URL
```
http://localhost:3001/api
```

All protected routes require:
```
Authorization: Bearer <token>
```

---

### Auth  `/api/auth`

#### `POST /api/auth/register`
Register a new user.
```json
{
  "email": "john@example.com",
  "password": "secret123",
  "full_name": "John Doe",
  "phone": "9876543210"   // optional
}
```
**Response 201:**
```json
{
  "message": "Account created successfully.",
  "token": "<jwt>",
  "user": { "id": "...", "email": "...", "full_name": "...", "role": "user", ... }
}
```

---

#### `POST /api/auth/login`
```json
{ "email": "john@example.com", "password": "secret123" }
```
**Response 200:**
```json
{ "message": "Login successful.", "token": "<jwt>", "user": { ... } }
```

---

#### `GET /api/auth/me`  🔒
Returns the authenticated user's profile.

---

#### `PATCH /api/auth/me`  🔒
```json
{ "full_name": "John Smith", "phone": "9999999999", "avatar_url": "https://..." }
```

---

#### `POST /api/auth/change-password`  🔒
```json
{ "current_password": "old", "new_password": "newpass123" }
```

---

### Vehicles  `/api/vehicles`

#### `GET /api/vehicles`
List vehicles with optional filters.

| Query param | Type | Example |
|---|---|---|
| `location` | string | `Goa` |
| `type` | string | `scooty\|bike\|car\|suv` |
| `fuelType` | string | `petrol\|diesel\|electric` |
| `transmission` | string | `manual\|automatic` |
| `minPrice` | number | `500` |
| `maxPrice` | number | `3000` |
| `seats` | number | `4` |
| `available` | boolean | `true` |
| `sort` | string | `rating_desc\|price_asc\|price_desc\|reviews_desc` |
| `page` | number | `1` |
| `limit` | number | `20` |

**Response 200:**
```json
{
  "data": [ { "id": "v1", "name": "Honda Activa 6G", ... } ],
  "pagination": { "total": 29, "page": 1, "limit": 20, "pages": 2 }
}
```

---

#### `GET /api/vehicles/locations`
Returns a list of all unique rental locations.
```json
{ "data": ["Coorg", "Goa", "Jaipur", ...] }
```

---

#### `GET /api/vehicles/:id`
Get a single vehicle by ID.

---

#### `POST /api/vehicles`  🔒 Admin
Create a new vehicle listing.
```json
{
  "name": "New Vehicle", "type": "car", "price_per_day": 1500,
  "fuel_type": "petrol", "transmission": "manual", "seats": 5,
  "location": "Goa", "deposit": 5000,
  "provider_id": "p1", "provider_name": "Goa Wheels",
  "description": "...", "features": ["AC", "Bluetooth"],
  "image_url": "https://..."
}
```

---

#### `PATCH /api/vehicles/:id`  🔒 Admin
Update any vehicle field (partial update supported).

---

#### `DELETE /api/vehicles/:id`  🔒 Admin
Delete a vehicle.

---

### Bookings  `/api/bookings`  🔒

#### `GET /api/bookings`
Get the authenticated user's bookings.

| Query param | Example |
|---|---|
| `status` | `confirmed\|cancelled\|completed` |
| `page` | `1` |
| `limit` | `20` |

---

#### `GET /api/bookings/:id`
Get a single booking by ID (must belong to the logged-in user).

---

#### `POST /api/bookings`
Create a booking directly (without payment flow).
```json
{
  "vehicle_id": "v1",
  "start_date": "2026-04-10",
  "end_date": "2026-04-14",
  "payment_method": "upi",
  "payment_id": "PAY-EXTERNAL-123"
}
```

---

#### `PATCH /api/bookings/:id/cancel`
Cancel a confirmed booking.

---

#### `GET /api/bookings/admin/all`  🔒 Admin
List all bookings (all users).

---

### Payment  `/api/payment`  🔒

#### `POST /api/payment/process`
Process a payment and create a booking in one step.
```json
{
  "vehicle_id": "v1",
  "start_date": "2026-04-10",
  "end_date": "2026-04-14",
  "payment_method": "upi",
  "upi_id": "john@upi"
}
```

For card payments:
```json
{
  "payment_method": "card",
  "card_last4": "4242"
}
```

**Response 201:**
```json
{
  "message": "Payment successful! Booking confirmed. 🎉",
  "payment": {
    "id": "PAY-LV2ABC-XYZ123",
    "method": "upi",
    "amount": 1400,
    "currency": "INR",
    "status": "success"
  },
  "booking": { ... }
}
```

---

#### `GET /api/payment/verify/:paymentId`
Verify a payment by its ID.

---

## Database Schema

```
users
  id, email, password, full_name, phone, avatar_url, role, created_at, updated_at

vehicles
  id, name, type, price_per_day, fuel_type, transmission, seats,
  rating, reviews, image_url, provider_id, provider_name, location,
  available, deposit, description, features (JSON), created_at

bookings
  id, user_id, vehicle_id, vehicle_name, start_date, end_date, days,
  price_per_day, total_price, deposit, status, payment_method,
  payment_id, created_at, updated_at

reviews
  id, user_id, vehicle_id, booking_id, rating, comment, created_at
```

---

## Connecting the Frontend

In the frontend, replace the Supabase client calls with calls to this API.

Update your frontend's `.env`:
```
VITE_API_URL=http://localhost:3001/api
```

Example fetch helper:
```ts
// src/lib/api.ts
const BASE = import.meta.env.VITE_API_URL;

export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "API error");
  }
  return res.json();
}
```

---

## Folder Structure

```
ridesrenteasy-backend/
├── src/
│   ├── server.js             # Express app entry point
│   ├── db/
│   │   ├── database.js       # SQLite connection + schema init
│   │   └── seed.js           # Seed vehicles + demo users
│   ├── middleware/
│   │   └── auth.js           # JWT authenticate + requireAdmin
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── vehicleController.js
│   │   ├── bookingController.js
│   │   └── paymentController.js
│   └── routes/
│       ├── auth.js
│       ├── vehicles.js
│       ├── bookings.js
│       └── payment.js
├── .env.example
├── package.json
└── README.md
```

---

## Production Checklist

- [ ] Set a strong, unique `JWT_SECRET` (32+ random chars)
- [ ] Set `NODE_ENV=production`
- [ ] Point `CORS_ORIGIN` to your deployed frontend URL
- [ ] Replace SQLite with PostgreSQL for multi-instance deployments
- [ ] Integrate a real payment gateway (Razorpay / Cashfree) in `paymentController.js`
- [ ] Add HTTPS (via reverse proxy like Nginx or Caddy)
- [ ] Set up PM2 or Docker for process management
