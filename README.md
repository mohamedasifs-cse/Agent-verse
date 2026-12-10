# ⚡ VoltMind OS — AI-Powered EV Multi-Agent Operating System

VoltMind OS is an AI-powered Multi-Agent Operating System for Electric Vehicle mobility. It combines a Python FastAPI backend, a React web frontend, and a React Native mobile app to deliver real-time battery intelligence, intelligent route optimization, charging station management, energy coordination, predictive maintenance, and emergency assistance — all orchestrated by a 12-agent AI architecture powered by Groq LLaMA models.

---

## Table of Contents

- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [API Reference](#api-reference)
- [Real-Time Socket.IO Events](#real-time-socketio-events)
- [Features](#features)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## Architecture

```mermaid
graph TD
    Client["React Frontend / Mobile App"]
    WS["Socket.IO (Real-Time)"]
    API["FastAPI REST API"]
    SUP["Supervisor Agent"]

    Client -->|HTTP| API
    Client <-->|WebSocket| WS
    API --> SUP

    SUP --> S1["Stage 1 — Parallel"]
    S1 --> BA["Battery Intelligence"]
    S1 --> WA["Weather & Climate"]
    S1 --> DA["Driver Behavior & Safety"]
    S1 --> MA["Predictive Maintenance"]

    SUP --> S2["Stage 2 — Parallel"]
    S2 --> RA["Route Intelligence"]
    S2 --> CA["Charging Intelligence"]

    SUP --> S3["Stage 3 — Parallel"]
    S3 --> EA2["Emergency Assistance"]
    S3 --> GA["Grid Load & V2G"]
    S3 --> V2V["V2V Charge Transfer"]

    SUP --> S4["Stage 4 — Parallel"]
    S4 --> EN["Energy & Sustainability"]
    S4 --> PA["Pricing & Cost"]
    S4 --> AN["Analytics & Reports"]

    SUP --> SYNTH["Groq LLaMA-3.3-70B Final Synthesis"]
    SYNTH --> Client
```

The Supervisor Agent runs 12 specialized domain agents across 4 parallel stages, then synthesizes all outputs into a unified recommendation using Groq LLaMA-3.3-70B.

---

## Technology Stack

### Backend
| Technology | Version |
|---|---|
| Python | 3.12+ |
| FastAPI | ≥ 0.100.0 |
| Uvicorn (ASGI) | ≥ 0.22.0 |
| Python Socket.IO | ≥ 5.8.0 |
| Pydantic | ≥ 2.0 |
| HTTPX | ≥ 0.24.0 |
| PyMongo | ≥ 4.3.0 |
| Python-dotenv | ≥ 1.0.0 |

### Frontend (Web)
| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Tailwind CSS 3 | Styling |
| Socket.IO Client 4 | Real-time communication |
| React Three Fiber + Drei | 3D rendering |
| Three.js | 3D engine |
| React Leaflet + Leaflet | Map visualization |
| Framer Motion | Animations |
| Axios | HTTP client |

### Mobile
| Technology | Purpose |
|---|---|
| React Native (Expo) | Mobile framework |
| Expo Router | Navigation |
| Google Maps API | Map rendering |

### AI & External Services
| Service | Usage |
|---|---|
| Groq API | LLM inference (LLaMA-3.3-70B, LLaMA-3.1-8B) |
| OpenChargeMap API | Real charging station data |
| MongoDB Atlas | Persistent storage (optional) |

---

## Project Structure

```
Agent-verse/
├── backend/
│   ├── agents/
│   │   ├── analytics_agent.py
│   │   ├── battery_agent.py
│   │   ├── charging_agent.py
│   │   ├── driver_agent.py
│   │   ├── emergency_agent.py
│   │   ├── energy_agent.py
│   │   ├── grid_agent.py
│   │   ├── maintenance_agent.py
│   │   ├── pricing_agent.py
│   │   ├── route_agent.py
│   │   ├── supervisor_agent.py
│   │   ├── v2v_agent.py
│   │   └── weather_agent.py
│   ├── models/
│   │   └── schemas.py
│   ├── routes/
│   │   └── api.py
│   ├── simulators/
│   │   └── battery_simulator.py
│   ├── utils/
│   │   ├── charging_station_fetcher.py
│   │   ├── distance_calculator.py
│   │   └── groq_client.py
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   │   ├── useEVSystem.js
│   │   │   └── useVoiceAssistant.js
│   │   ├── utils/
│   │   └── App.js
│   ├── package.json
│   └── tailwind.config.js
└── mobile/
    ├── app/
    ├── components/
    ├── services/
    └── package.json
```

---

## Prerequisites

- Python 3.12+
- Node.js 18+
- MongoDB (local or Atlas) — optional, app runs without it
- [Groq API key](https://console.groq.com) (free)
- [OpenChargeMap API key](https://openchargemap.org/site/develop/api) (free)
- Google Maps API key (mobile only)

---

## Environment Variables

### Backend — `backend/.env`

Copy `backend/.env.example` and fill in your values:

```env
GROQ_API_KEY=<your_groq_api_key>
OCM_API_KEY=<your_openchargemap_api_key>
MONGODB_URI=mongodb://localhost:27017/ev_multiagent
PORT=5000
```

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Groq API key for LLM inference. Get one free at console.groq.com |
| `OCM_API_KEY` | OpenChargeMap API key for real charging station data |
| `MONGODB_URI` | MongoDB connection string. App falls back to in-memory storage if not set |
| `PORT` | Server port (default: 5000). Auto-increments if port is busy |

### Mobile — `mobile/.env`

```env
EXPO_PUBLIC_API_URL=http://<your_local_ip>:5000
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=<your_google_maps_api_key>
```

> Never commit `.env` files. They are listed in `.gitignore`.

---

## Backend Setup

`main.py` creates a FastAPI application and wraps it with `socketio.ASGIApp` so that a single Uvicorn process handles both HTTP REST requests and real-time Socket.IO connections.

### 1. Create and activate a virtual environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux / macOS:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 2. Install dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env with your API keys
```

### 4. Start the backend

```bash
uvicorn main:socket_app --host 0.0.0.0 --port 5000 --reload
```

The server starts at `http://localhost:5000`. Verify with:

```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00Z",
  "backend": "Python FastAPI + Socket.IO"
}
```

---

## Frontend Setup

```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

The app opens at `http://localhost:3000`. Set the backend URL if needed (defaults to `http://localhost:5000`).

---

## API Reference

All REST endpoints are prefixed with `/api`.

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |

### Vehicles

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/vehicles?userId=<id>` | List vehicles for a user |
| POST | `/api/vehicles` | Register a new vehicle |
| PUT | `/api/vehicles/{vehicle_id}` | Update vehicle details |
| DELETE | `/api/vehicles/{vehicle_id}` | Remove a vehicle |

### Analysis

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analyze` | Run 12-agent analysis on telemetry data |

Request body:
```json
{
  "telemetry": { "soc": 70, "soh": 90, "mode": "driving", ... },
  "origin": { "lat": 37.7749, "lon": -122.4194 },
  "destination": { "lat": 37.8044, "lon": -122.2712 },
  "vehicleId": "demo_v1"
}
```

### Charging Stations

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/stations?lat=&lon=&radius=25&max=15` | Fetch nearby charging stations via OpenChargeMap |

### Simulator

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/simulator/{vehicle_id}/telemetry` | Get current telemetry snapshot |
| POST | `/api/simulator/{vehicle_id}/mode` | Change simulator mode |

Mode request body:
```json
{ "mode": "driving", "params": { "speedKmh": 80 } }
```

Supported modes: `idle`, `driving`, `charging`, `overheat`, `rain`

### Bookings & Queue

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/charging-stations/{station_id}/slots?date=YYYY-MM-DD` | Get available time slots |
| POST | `/api/charging-stations/{station_id}/book` | Book a charging slot |
| POST | `/api/charging-stations/{station_id}/queue` | Join the walk-in queue |
| GET | `/api/bookings?userId=<id>` | List user bookings |
| GET | `/api/bookings/{booking_id}` | Get a specific booking |
| POST | `/api/bookings/{booking_id}/cancel` | Cancel a booking |
| POST | `/api/bookings/{booking_id}/start-charging` | Mark charging as started |
| POST | `/api/bookings/{booking_id}/complete-charging` | Mark charging as completed |

### Charging History

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/charging-history/{vehicle_id}` | Get charging session history |
| POST | `/api/charging-session` | Record a charging session |

---

## Real-Time Socket.IO Events

Connect to `http://localhost:5000` using the Socket.IO client.

### Server → Client

| Event | Payload | Description |
|---|---|---|
| `simulator:ready` | `{ vehicleId, telemetry }` | Emitted on connection with initial telemetry |
| `telemetry:{vehicleId}` | Telemetry object | Per-vehicle telemetry tick |
| `telemetry:latest` | `{ vehicleId, ...telemetry }` | Latest telemetry broadcast |
| `simulator:modeChanged` | `{ mode }` | Confirms mode change |
| `agent:start` | `{ agent, timestamp }` | Agent execution started |
| `agent:update` | `{ agent, result, durationMs, timestamp }` | Agent completed |
| `agent:complete` | `{ totalDuration, agentLog }` | All agents finished |
| `booking:updated` | Booking object | Booking status changed |
| `queue:updated` | `{ stationId, queueCount, queue }` | Station queue updated |

### Client → Server

| Event | Payload | Description |
|---|---|---|
| `simulator:setMode` | `{ mode, params }` | Change simulator mode |

---

## Features

### Implemented

| Feature | Description |
|---|---|
| 12-Agent AI Orchestration | Supervisor runs 12 specialized agents in 4 parallel stages |
| Battery Intelligence | SOC/SOH monitoring, health grading, charging recommendations |
| Physics-Based Simulator | Real-time battery simulation with idle/driving/charging/overheat/rain modes |
| Route Intelligence | Route planning with EV range awareness |
| Charging Station Discovery | Live data from OpenChargeMap API |
| Slot Booking & Queue | Time-slot booking with double-booking protection and live queue management |
| Emergency Assistance | Low-battery emergency detection and recommended actions |
| V2V Charge Transfer | Vehicle-to-vehicle energy sharing coordination |
| Grid & V2G Optimization | Grid load awareness and vehicle-to-grid recommendations |
| Energy & Sustainability | Carbon savings tracking |
| Dynamic Pricing | Trip cost estimation |
| Weather & Climate Intelligence | Range impact from ambient temperature and conditions |
| Driver Behavior & Safety | Eco-score and driving style analysis |
| Predictive Maintenance | Vehicle health scoring and maintenance alerts |
| Analytics Dashboard | Performance scoring and historical analysis |
| 3D Web UI | Three.js vehicle, battery tank, and agent network visualizations |
| Interactive Map | Leaflet-based charging station map |
| React Native Mobile App | Full-featured mobile companion app |

### Planned / Not Yet Verified

- Production WebSocket stability on Vercel serverless
- Persistent MongoDB integration in production deployment

---

## Deployment

### Intended Architecture

| Component | Platform |
|---|---|
| React Web Frontend | Vercel |
| Python FastAPI Backend | Vercel (Python runtime) |
| Database | MongoDB Atlas |
| AI Inference | Groq API |

### Important Notes

> **Vercel Serverless Limitations:** Vercel functions have execution duration limits and do not maintain persistent in-memory state between invocations. Background battery simulations and Socket.IO sessions rely on persistent connections. In a serverless environment, clients must support reconnection and state recovery. For production use with persistent simulation state, a long-running server (e.g., Railway, Render, or a VPS) is recommended.

> WebSocket functionality on Vercel has not been verified in production. Local development with `uvicorn --reload` is the confirmed working environment.

---

## Troubleshooting

**Port already in use**
The backend auto-increments the port if 5000 is busy. Check the console output for the actual port.

**Groq API errors**
Verify `GROQ_API_KEY` in `backend/.env`. Without a valid key, all agents return physics-based fallback responses — the app still works.

**No charging stations loading**
Verify `OCM_API_KEY` in `backend/.env`. Without it, the `/api/stations` endpoint returns an error but all agents continue to function.

**MongoDB connection errors**
MongoDB is optional. Without a valid `MONGODB_URI`, the app uses in-memory storage. Data will not persist across restarts.

**Frontend cannot connect to backend**
Ensure the backend is running on port 5000 and CORS is not blocked. The backend allows all origins by default in development.

**Mobile app map not loading**
Set `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` in `mobile/.env` with a valid Google Maps Android SDK key.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

Please ensure backend changes include updated `requirements.txt` if new dependencies are added, and that no API keys or secrets are committed.

---

> Built for hackathon demonstration. Production hardening — particularly around persistent WebSocket sessions and serverless deployment — is ongoing.
