const express = require('express');
const createRedisClient = require('./src/config/redis');
const BookingService = require('./src/services/bookingService');
const createBookingRoutes = require('./src/routes/bookingRoutes');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    const redisClient = await createRedisClient();
    const bookingService = new BookingService(redisClient);
    const bookingRoutes = createBookingRoutes(bookingService);

    app.use('/api', bookingRoutes);

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
