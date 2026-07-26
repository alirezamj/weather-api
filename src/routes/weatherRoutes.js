import express from 'express';
import redisClient from '../config/redis.js';
import fetchWeatherFromAPI from '../services/weatherService.js';

const router = express.Router();

//Get /weather/:city
router.get('/:city', async (req, res , next) => {
    const city = req.params.city.trim();
    if (!city) {
        return res.status(400).json({ error: 'City name is required' });
    }

    const cacheKey = `weather:${city.toLowerCase()}`;

    try {
        // check redis cache
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) {
            return res.json({
                source: 'cache',
                data: JSON.parse(cachedData),
                retrievedAt: new Date().toISOString(),
            });
        }

        // cache miss - call the external API
        const weatherData = await fetchWeatherFromAPI(city);

        // Store in Redis with TTL
        const ttl = parseInt(process.env.CACHE_TTL) || 43200;
        await redisClient.setEx(cacheKey, ttl, JSON.stringify(weatherData));

        //Return fresh data
        return res.json({
            source: 'api',
            data: weatherData,
            fetchedAt: new Date().toISOString(),
        });

    } catch (error) {
        //Pass errors to the global error handler
        next(error);
    }
});

export default router;
