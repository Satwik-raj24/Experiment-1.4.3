const redis = require('redis');

async function createRedisClient() {
  const client = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
  });

  client.on('error', (err) => console.error('Redis Client Error', err));
  
  await client.connect();
  console.log('Redis connected');
  
  return client;
}

module.exports = createRedisClient;
