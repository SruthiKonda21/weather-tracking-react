
import React from "react";

function CurrentWeather({ weather }) {

  // Get weather icon code
  const iconCode = weather.weather[0].icon;

  // Create weather icon URL
  const iconUrl =
    `https://openweathermap.org/img/wn/${iconCode}@4x.png`;


  // Convert Unix timestamp into city's local time
  const getTime = (timestamp) => {

    const localTimestamp =
      (timestamp + weather.timezone) * 1000;

    const date = new Date(localTimestamp);

    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC"
    });

  };


  return (

    <div className="bg-gradient-to-br, from-sky-500 to-blue-700 rounded-3xl p-8 text-white shadow-xl">

      {/* City Information */}
      <div className="flex justify-between items-center">

        <div>

          <p className="text-blue-100">
            Current Weather
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {weather.name}, {weather.sys.country}
          </h2>

          <p className="text-blue-100 capitalize mt-2">
            {weather.weather[0].description}
          </p>

        </div>

        {/* Weather Icon */}
        <img
          src={iconUrl}
          alt={weather.weather[0].description}
          className="w-28 h-28"
        />

      </div>


      {/* Temperature */}
      <div className="mt-6">

        <h1 className="text-7xl font-bold">
          {Math.round(weather.main.temp)}°C
        </h1>

        <p className="text-blue-100 mt-2">
          Feels like {Math.round(weather.main.feels_like)}°C
        </p>

      </div>


      {/* Sunrise and Sunset */}
      <div className="grid grid-cols-2 gap-5 mt-8">

        <div className="bg-white/15 rounded-xl p-4">

          <p className="text-blue-100 text-sm">
            Sunrise
          </p>

          <h3 className="text-xl font-bold mt-2">
            {getTime(weather.sys.sunrise)}
          </h3>

        </div>


        <div className="bg-white/15 rounded-xl p-4">

          <p className="text-blue-100 text-sm">
            Sunset
          </p>

          <h3 className="text-xl font-bold mt-2">
            {getTime(weather.sys.sunset)}
          </h3>

        </div>

      </div>

    </div>

  );

}

export default CurrentWeather;
