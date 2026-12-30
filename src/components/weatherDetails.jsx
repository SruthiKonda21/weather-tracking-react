
import React from "react";

function WeatherDetails({ weather }) {

  return (

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">

        <p className="text-gray-400 text-sm">
          Humidity
        </p>

        <h2 className="text-2xl font-bold text-white mt-3">
          {weather.main.humidity}%
        </h2>

      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">

        <p className="text-gray-400 text-sm">
          Wind Speed
        </p>

        <h2 className="text-2xl font-bold text-white mt-3">
          {weather.wind.speed} m/s
        </h2>

      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">

        <p className="text-gray-400 text-sm">
          Pressure
        </p>

        <h2 className="text-2xl font-bold text-white mt-3">
          {weather.main.pressure} hPa
        </h2>

      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">

        <p className="text-gray-400 text-sm">
          Visibility
        </p>

        <h2 className="text-2xl font-bold text-white mt-3">
          {(weather.visibility / 1000).toFixed(1)} km
        </h2>

      </div>

    </div>

  );

}

export default WeatherDetails;
