
import axios from "axios";

// Get API key from .env file
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

// OpenWeather API base URL
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Get current weather
export const getCurrentWeather = async (city) => {

  const response = await axios.get(
    `${BASE_URL}/weather`,
    {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    }
  );

  return response.data;
};

// Get five day forecast
export const getForecast = async (city) => {

  const response = await axios.get(
    `${BASE_URL}/forecast`,
    {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    }
  );

  return response.data;
};
