const { v4: uuidv4 } = require('uuid');

const TOTAL_SEATS = 50;
const LOCK_TIMEOUT = 5000;

class BookingService {
  constructor(redisClient) {
    this.redis = redisClient;
    this.initSeats();
  }

  async initSeats() {
    const exists = await this.redis.exists('available_seats');
    if (!exists) {
      await this.redis.set('available_seats', TOTAL_SEATS);
    }
  }

  async acquireLock(seatId) {
    const lockKey = `lock:seat:${seatId}`;
    const token = uuidv4();
    const acquired = await this.redis.set(lockKey, token, {
      NX: true,
      EX: Math.floor(LOCK_TIMEOUT / 1000)
    });
    return acquired ? token : null;
  }

  async releaseLock(seatId, token) {
    const lockKey = `lock:seat:${seatId}`;
    const currentToken = await this.redis.get(lockKey);
    if (currentToken === token) {
      await this.redis.del(lockKey);
    }
  }

  async bookSeat(userId, seatId) {
    const token = await this.acquireLock(seatId);
    if (!token) {
      throw new Error('Seat is being booked by another user');
    }

    try {
      const seatStatus = await this.redis.get(`seat:${seatId}`);
      if (seatStatus === 'booked') {
        throw new Error('Seat already booked');
      }

      const available = await this.redis.get('available_seats');
      if (parseInt(available) <= 0) {
        throw new Error('No seats available');
      }

      await this.redis.multi()
        .set(`seat:${seatId}`, 'booked')
        .set(`booking:${seatId}`, userId)
        .decr('available_seats')
        .exec();

      return { success: true, message: `Seat ${seatId} booked for user ${userId}` };
    } finally {
      await this.releaseLock(seatId, token);
    }
  }

  async getAvailableSeats() {
    const available = await this.redis.get('available_seats');
    return { availableSeats: parseInt(available) || TOTAL_SEATS, totalSeats: TOTAL_SEATS };
  }

  async resetSeats() {
    await this.redis.flushDb();
    await this.redis.set('available_seats', TOTAL_SEATS);
    return { message: 'Seats reset' };
  }
}

module.exports = BookingService;
