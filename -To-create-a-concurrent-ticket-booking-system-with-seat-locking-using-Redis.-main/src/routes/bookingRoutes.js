const express = require('express');
const router = express.Router();

module.exports = (bookingService) => {
  router.post('/book', async (req, res) => {
    const { userId, seatId } = req.body;

    if (!userId || !seatId) {
      return res.status(400).json({ error: 'userId and seatId required' });
    }

    try {
      const result = await bookingService.bookSeat(userId, seatId);
      res.json(result);
    } catch (error) {
      res.status(409).json({ error: error.message });
    }
  });

  router.get('/seats', async (req, res) => {
    try {
      const result = await bookingService.getAvailableSeats();
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  router.post('/reset', async (req, res) => {
    try {
      const result = await bookingService.resetSeats();
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};
