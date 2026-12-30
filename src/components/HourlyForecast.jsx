
import React from "react";

function HourlyForecast({ forecast }) {

  // Get the first 8 forecast records
  const hourlyData = forecast.list.slice(0, 8);

  // Format time
  const getTime = (dateTime) => {

    const date = new Date(dateTime.replace(" ", "T") + "Z");

    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });

  };

  return (

    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mt-6">

      <h2 className="text-xl font-bold text-white mb-6">
        Hourly Forecast
      </h2>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">

        {hourlyData.map((item) => {

          const iconCode = item.weather[0].icon;

          const iconUrl =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

          return (

            <div
              key={item.dt}
              className="text-center"
            >

              <p className="text-gray-400 text-sm">
                {getTime(item.dt_txt)}
              </p>

              <img
                src={iconUrl}
                alt="Weather"
                className="w-14 h-14 mx-auto"
              />

              <h3 className="text-white font-bold">
                {Math.round(item.main.temp)}°C
              </h3>

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default HourlyForecast;
