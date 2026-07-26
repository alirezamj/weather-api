import axios from 'axios';

const WEATHER_API_BASE = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

const fetchWeatherFromAPI = async (city) => {
    const url = `${WEATHER_API_BASE}/${encodeURIComponent(city)}?unitGroup=metric&key=${process.env.WEATHER_API_KEY}&contentType=json`;

    try {
        const response = await axios.get(url, { timeout: 10000 });
        return response.data;
    } catch (error) {
        //re-throw with a clean structure
        if (error.response) {
            //the API responded with a status other than 2xx
            throw {
                status: error.response.status,
                message: error.response.data.message || 'Weather API error',
            };
        } else if (error.request) {
            //No response.received (network issue)
            throw {
                status: 503,
                message: 'Weather service is currently unavailable',
            };
        } else {
            throw {
                status: 500,
                message: error.message || 'Internal server error',
            };
        }
    }
};

export default fetchWeatherFromAPI;