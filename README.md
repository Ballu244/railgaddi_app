# RailGaDDi - Indian Railways Live Train Tracking & Station Information Platform

RailGaDDi is a professional, full-stack web application designed for real-time train tracking, route timelines, interactive map visualization, weather updates, railway station search, and user analytics for Indian Railways.

---

## 🌟 Key Features

- **Real-time Live Running Status**: Instant updates on current location, delays, last crossed station, and upcoming stations.
- **Interactive Live Map**: Leaflet & OpenStreetMap integration with custom animated train markers, station markers, and route polyline paths.
- **Vertical Route Timeline**: Clear visualization of station arrival/departure times, platform numbers, distance, scheduled vs actual times, and delay status.
- **Weather Integration**: OpenWeather integration showing live temperature, humidity, wind speed, and weather condition at the train's current location or stations.
- **Station Search & Insights**: View detailed station schedules, amenities/facilities, city, and state information.
- **User Accounts & Dashboard**: JWT authentication with HTTP-only cookies, favorite trains and stations, recent search history.
- **Analytics & Admin Dashboard**: Platform analytics on popular trains, frequent searches, API status, and user metrics.
- **PWA & Dark Mode Support**: Mobile-first responsive UI, installable PWA manifest, dark mode switch.

---

## 🏗️ Architecture & Technology Stack

### Backend

- **Runtime**: Node.js & Express.js
- **Database**: MongoDB & Mongoose
- **Security**: JWT, bcrypt, Helmet, CORS, Rate Limiting, Cookie Parser
- **Services**: Modular service architecture (`railway.service.js`, `weather.service.js`, `notification.service.js`) with automatic high-fidelity fallback dataset for zero-config offline demonstration.
- **Documentation**: Swagger / OpenAPI integration at `/api-docs`.

### Frontend

- **Core**: React 18, Vite, React Router DOM v6
- **Styling**: Tailwind CSS with custom Railway design tokens (Deep Navy `#0B1F33`, Railway Blue `#1769AA`, Amber `#F5A623`)
- **Maps**: Leaflet & React Leaflet with custom SVG markers
- **Icons & Animation**: Lucide React, Framer Motion
- **HTTP Client**: Axios with interceptors

---

## 🚀 Quick Start Guide

### 1. Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB (Local instance or MongoDB Atlas URI)

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # Update MONGODB_URI and JWT_SECRET if needed
npm run seed           # Seed sample trains and stations database
npm run dev            # Starts backend on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev            # Starts Vite dev server on http://localhost:5173
```

---

## 📑 API Endpoints Overview

| Method   | Endpoint                            | Description                        |
| -------- | ----------------------------------- | ---------------------------------- |
| **POST** | `/api/auth/register`                | Register new user                  |
| **POST** | `/api/auth/login`                   | Authenticate user & set JWT cookie |
| **GET**  | `/api/auth/me`                      | Fetch active user profile          |
| **GET**  | `/api/trains/search?q=`             | Search trains by number/name       |
| **GET**  | `/api/trains/:trainNumber/status`   | Live train running status          |
| **GET**  | `/api/trains/:trainNumber/route`    | Complete station route & schedule  |
| **GET**  | `/api/stations/search?q=`           | Search stations                    |
| **GET**  | `/api/stations/:stationCode`        | Station details & trains schedule  |
| **GET**  | `/api/weather?lat=&lon=`            | Station/train weather information  |
| **GET**  | `/api/favorites`                    | Get user saved favorites           |
| **POST** | `/api/favorites/train/:trainNumber` | Toggle favorite train              |
| **GET**  | `/api/admin/stats`                  | Admin platform analytics           |

Full API specification available at `http://localhost:5000/api-docs`.
