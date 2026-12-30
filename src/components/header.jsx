
import React, { useState } from "react";

function Header({ onSearch }) {

  const [city, setCity] = useState("");

  const handleSubmit = (event) => {

    event.preventDefault();

    if (city.trim() === "") {
      return;
    }

    onSearch(city.trim());

    setCity("");

  };

  return (

    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-8">

      <div>

        <p className="text-sky-400 text-sm font-semibold">
          WEATHER DASHBOARD
        </p>

        <h1 className="text-3xl font-bold text-white mt-2">
          Weather Overview
        </h1>

        <p className="text-gray-400 mt-2">
          Check the weather conditions around the world.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="flex w-full md:w-96"
      >

        <input
          type="text"
          placeholder="Search your city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-l-xl text-white outline-none focus:border-sky-400"
        />

        <button
          type="submit"
          className="bg-sky-500 hover:bg-sky-600 px-5 rounded-r-xl text-white font-semibold"
        >
          Search
        </button>

      </form>

    </div>

  );

}

export default Header;
