import 'dotenv/config.js';
import express from 'express';
import weatherRoutes from './routes/weatherRoutes.js';
import rateLimit from './middleware/rateLimiter.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(express.json());

//Apply rate limiting globally (or just to the weather routes)
app.use('/weather', rateLimit);

//Routes
app.use('/weather', weatherRoutes);

//Health check (useful for monitoring)
app.get('/health', (req, res) => {
    res.json({ status:'ok', timestamp: new Date().toISOString() });
});

//Global error handler - must be the last middleware
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
})