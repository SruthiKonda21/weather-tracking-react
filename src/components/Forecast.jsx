
import React from "react";

function Forecast({ forecast }) {

  // Get selected city's timezone
  const timezone = forecast.city.timezone;

  // Store daily forecast information
  const dailyForecast = {};

  // Loop through forecast records
  forecast.list.forEach((item) => {

    // Convert timestamp into local city date
    const localDate = new Date(
      (item.dt + timezone) * 1000
    );

    const year = localDate.getUTCFullYear();

    const month = String(
      localDate.getUTCMonth() + 1
    ).padStart(2, "0");

    const day = String(
      localDate.getUTCDate()
    ).padStart(2, "0");

    const dateKey = `${year}-${month}-${day}`;

    // Store first forecast record for each date
    if (!dailyForecast[dateKey]) {

      dailyForecast[dateKey] = item;

    }

  });

  // Convert object into array
  const forecastDays = Object.entries(
    dailyForecast
  ).slice(0, 5);


  // Get weekday name
  const getDayName = (date) => {

    const day = new Date(date + "T12:00:00Z");

    return day.toLocaleDateString("en-US", {
      weekday: "long",
      timeZone: "UTC"
    });

  };


  return (

    <div className="mt-10">

      <h2 className="text-2xl font-bold text-white mb-6">
        5 Day Forecast
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">

        {forecastDays.map(([date, item]) => {

          // Get weather icon
          const iconCode = item.weather[0].icon;

          // Create icon URL
          const iconUrl =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

          return (

            <div
              key={date}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-5 text-center hover:border-sky-400 transition"
            >

              {/* Day Name */}
              <h3 className="text-white font-semibold">
                {getDayName(date)}
              </h3>

              {/* Weather Icon */}
              <img
                src={iconUrl}
                alt={item.weather[0].description}
                className="w-20 h-20 mx-auto"
              />

              {/* Weather Description */}
              <p className="text-gray-400 text-sm capitalize">
                {item.weather[0].description}
              </p>

              {/* Temperature */}
              <h3 className="text-2xl font-bold text-white mt-3">
                {Math.round(item.main.temp)}°C
              </h3>

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default Forecast;
