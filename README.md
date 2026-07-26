# Weather API Wrapper Service

A caching weather API wrapper service built with Node.js, Express, and Redis. This service acts as a proxy between clients and the Visual Crossing Weather API, providing caching, rate limiting, and error handling.

## Features

- ✅ **Caching**: Redis-based caching (12-hour TTL) to reduce API calls
- ✅ **Rate Limiting**: 100 requests per 15 minutes per IP
- ✅ **Error Handling**: Comprehensive error handling with proper HTTP status codes
- ✅ **Real-time Updates**: Fresh API data on cache miss
- ✅ **Health Check**: Monitor service health at `/health`
- ✅ **API Source Tracking**: Response indicates if data is from cache or API

## Tech Stack

- **Node.js** + **Express** - Backend framework
- **Redis** - Caching layer
- **Axios** - HTTP client for external API calls
- **express-rate-limit** - Rate limiting middleware
- **dotenv** - Environment variable management

## Prerequisites

- Node.js (v14+)
- Redis server
- Visual Crossing API key (free tier available)

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/weather-api-wrapper.git
   cd weather-api-wrapper

## project address
https://roadmap.sh/projects/weather-api-wrapper-service
