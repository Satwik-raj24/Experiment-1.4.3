# Concurrent Ticket Booking System

A ticket booking system with Redis-based distributed locking to prevent race conditions and overbooking.

## Prerequisites

- Node.js 18+
- Redis server or Docker

## Setup

### Option 1: Docker Compose (Recommended)
```bash
npm install
docker-compose up
```

### Option 2: Local Setup
1. Install dependencies:
```bash
npm install
```

2. Start Redis:
```bash
docker run -d --name redis-server -p 6379:6379 redis
```

3. Start the application:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

## API Endpoints

### Book a Ticket
```bash
POST http://localhost:3000/api/book
Content-Type: application/json

{
  "userId": "user123",
  "seatId": "5"
}
```

### Get Available Seats
```bash
GET http://localhost:3000/api/seats
```

### Reset All Seats
```bash
POST http://localhost:3000/api/reset
```

## Load Testing

Run concurrent booking simulation:
```bash
npm test
```

This simulates 10 concurrent users per second for 30 seconds attempting to book random seats.

## How It Works

1. **Distributed Lock**: Uses Redis SET with NX and EX flags with UUID token ownership
2. **Lock Timeout**: 5 seconds to prevent deadlocks
3. **Token Validation**: UUID tokens ensure only lock owner can release
4. **Atomic Operations**: Redis MULTI/EXEC for transaction safety
5. **Modular Architecture**: Feature-based module layout with services and routes

## Project Structure

```
├── src/
│   ├── config/
│   │   └── redis.js          # Redis client configuration
│   ├── services/
│   │   └── bookingService.js # Booking logic with locking
│   └── routes/
│       └── bookingRoutes.js  # API route handlers
├── server.js                 # Application entry point
├── docker-compose.yml        # Docker setup
└── artillery.yml             # Load test configuration
```

## Key Features

- Prevents overbooking through distributed locking
- UUID-based lock token ownership for safe release
- Automatic lock expiry prevents deadlocks
- Atomic Redis transactions ensure data consistency
- Modular feature-based architecture
- Docker Compose for easy local setup
- Handles concurrent requests safely
