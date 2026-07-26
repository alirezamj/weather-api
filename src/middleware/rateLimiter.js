import rateLimit from "express-rate-limit";

const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW) * 60 * 1000, //minutes to ms
    max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
    standardHeaders: true, //Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false,
    message: {
        error: 'Too many requests',
        message: `You have exceeded the ${process.env.RATE_LIMIT_MAX} requests per ${process.env.RATE_LIMIT_WINDOW} minute limit.`,
    },
});

export default limiter;