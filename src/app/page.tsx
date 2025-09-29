"use client";

import { useState } from "react";

interface WeatherData {
  name: string;
  sys: { country: string };
  main: { temp: number };
  weather: { description: string }[];
}

export default function WeatherPage() {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string>("");

  const getWeather = async () => {
    try {
      setError("");
      const res = await fetch(`http://localhost:5000/weather?city=${city}`);
      if (!res.ok) {
        throw new Error("Failed to fetch weather");
      }
      const data: WeatherData = await res.json();
      setWeather(data);
    } catch (err: unknown) {
  if (err instanceof Error) {
    setError(err.message);
  } else {
    setError("Unexpected error");
  }
  setWeather(null);
}

  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-sky-100">
      <h1 className="text-2xl font-bold mb-4">🌤️ Weather App</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={city}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCity(e.target.value)}

          placeholder="Enter city..."
          className="px-4 py-2 rounded border border-gray-300"
        />
        <button
          onClick={getWeather}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-600">{error}</p>}

      {weather && (
        <div className="bg-white shadow rounded p-4 mt-4 text-center">
          <h2 className="text-xl font-semibold">
            {weather.name}, {weather.sys.country}
          </h2>
          <p className="text-lg">🌡️ Temp: {weather.main.temp}°C</p>
          <p className="capitalize">☁️ Air: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}
