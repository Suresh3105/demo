import React, { useState, type FC} from "react";
import axios from "axios";
import "./index.css";

type WeatherData = {
  temp: number;
  humidity: number;
  city: string;
};

type Errors = {
  city: string;
};

const Dashboard:FC = () => {
  const apiKey = "d0b5b2ec72750c8c94792a39f3d3d4af";

  const [cityInput, setCityInput] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<Errors>({ city: "" });

  const fetchWeather = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!cityInput.trim()) {
      setError({ city: "Please enter a valid city" });
      return;
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=${apiKey}&units=metric`
      );

      const { temp, humidity } = response.data.main;
      const cityName = response.data.name;

      setWeather({ temp, humidity, city: cityName });
      setError({ city: "" });
    } catch (err) {
      setWeather(null);
      setError({ city: "City not found, please enter valid" });
    }
  };

  return (
    <div className="weather-container">
      <form onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="Enter city"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {error.city && <p className="error">{error.city}</p>}

      {weather && (
        <div className="weather-info">
          <h2>{weather.city}</h2>
          <p>Temperature: {weather.temp} °C</p>
          <p>Humidity: {weather.humidity} %</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
