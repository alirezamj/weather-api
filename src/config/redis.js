import redis from 'redis';

const redisClient = redis.createClient({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
});

redisClient.on('connect', () => console.log('connected to redis'));
redisClient.on('error', (err) => console.error(' Redis Error:', err));

// Connect immediately (top-level await is fine in modules, or use IIFE)
(async () => {
    await redisClient.connect();
})();

export default redisClient;
