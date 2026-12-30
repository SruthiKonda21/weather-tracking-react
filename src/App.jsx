
import React, { useEffect, useState } from "react";

// Import Components
import Header from "./components/header";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/weatherDetails";
import HourlyForecast from "./components/HourlyForecast";
import Forecast from "./components/Forecast";

// Import Weather API Functions
import {
  getCurrentWeather,
  getForecast
} from "./services/weatherService";


function App() {

  // Store city name
  const [city, setCity] = useState("Hyderabad");

  // Store current weather data
  const [weather, setWeather] = useState(null);

  // Store forecast data
  const [forecast, setForecast] = useState(null);

  // Store loading status
  const [loading, setLoading] = useState(false);

  // Store error message
  const [error, setError] = useState("");


  // Generate snowflakes only once
  const [snowflakes] = useState(() => {

    const flakes = [];

    for (let i = 0; i < 30; i++) {

      flakes.push({

        id: i,

        left: Math.random() * 100,

        size: Math.random() * 10 + 8,

        duration: Math.random() * 10 + 10,

        delay: Math.random() * 10

      });

    }

    return flakes;

  });


  // Fetch Weather Information
  const fetchWeather = async (cityName) => {

    try {

      // Start loading
      setLoading(true);

      // Clear previous error
      setError("");

      // Check API key
      if (!import.meta.env.VITE_OPENWEATHER_API_KEY) {

        throw new Error("API_KEY_MISSING");

      }

      // Fetch current weather
      const currentWeather = await getCurrentWeather(cityName);

      // Fetch forecast
      const forecastData = await getForecast(cityName);

      // Update weather data
      setWeather(currentWeather);

      // Update forecast data
      setForecast(forecastData);

    }

    catch (error) {

      console.log(error);

      // API key missing
      if (error.message === "API_KEY_MISSING") {

        setError(
          "Please add your OpenWeather API key in the .env file."
        );

      }

      // City not found
      else if (
        error.response &&
        error.response.status === 404
      ) {

        setError(
          "City not found. Please enter a valid city name."
        );

      }

      // Invalid API key
      else if (
        error.response &&
        error.response.status === 401
      ) {

        setError(
          "Invalid API key. Please check your API key."
        );

      }

      // Other errors
      else {

        setError(
          "Something went wrong. Please try again."
        );

      }

      // Clear previous weather information
      setWeather(null);

      setForecast(null);

    }

    finally {

      // Stop loading
      setLoading(false);

    }

  };


  // Load default weather when application starts
  useEffect(() => {

    fetchWeather("Hyderabad");

  }, []);


  // Handle City Search
  const handleSearch = (cityName) => {

    setCity(cityName);

    fetchWeather(cityName);

  };


  return (

    <>

      {/* Snowfall Animation Background */}
      <div className="snowfall">

        {snowflakes.map((flake) => (

          <span
            key={flake.id}
            className="snowflake"
            style={{
              left: `${flake.left}%`,
              fontSize: `${flake.size}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`
            }}
          >
            ❄

          </span>

        ))}

      </div>


      {/* Main Weather Dashboard */}
      <div className="dashboard-content min-h-screen px-4 py-8 sm:px-8 lg:px-16">

        <div className="max-w-6xl mx-auto">

          {/* Header Component */}
          <Header onSearch={handleSearch} />


          {/* Loading Message */}
          {loading ? (

            <div className="text-center py-20">

              <h2 className="text-2xl font-bold text-white">

                Loading Weather...

              </h2>

              <p className="text-gray-400 mt-3">

                Please wait while we fetch weather information.

              </p>

            </div>

          ) : error ? (

            /* Error Message */
            <div className="bg-red-500/10 border border-red-500 rounded-xl p-6 text-center">

              <p className="text-red-400 text-lg">

                {error}

              </p>

            </div>

          ) : weather && forecast ? (

            /* Weather Dashboard Content */
            <>

              {/* Current Weather */}
              <CurrentWeather weather={weather} />


              {/* Weather Details */}
              <WeatherDetails weather={weather} />


              {/* Hourly Forecast */}
              <HourlyForecast forecast={forecast} />


              {/* Five Day Forecast */}
              <Forecast forecast={forecast} />

            </>

          ) : null}


          {/* Footer */}
          <footer className="text-center text-gray-500 mt-16 text-sm">

            <p>

              WeatherTrack | Powered by OpenWeather

            </p>

          </footer>

        </div>

      </div>

    </>

  );

}

export default App;
