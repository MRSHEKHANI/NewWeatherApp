import React from "react";
import "../styles/CurrentWeather.css";
import { ICON_URL } from "../utils/constants";

export default function CurrentWeather({ data }) {
  if (!data) return null;
  return (
    <div className="current-weather">
      <div className="weather-header">
        <h2>
          {data.name}, {data.sys.country}
        </h2>
        <p>{new Date(data.dt * 1000).toLocaleDateString()}</p>
      </div>
      <div className="weather-main">
        <div className="weather-temp">
          <img
            src={`${ICON_URL}/${data.weather[0].icon}@2x.png`}
            alt={data.weather[0].description}
          />
          <span>{Math.round(data.main.temp)}°C</span>
        </div>
        <div className="weather-details">
          <p>{data.weather[0].description}</p>
          <p>Feels like: {Math.round(data.main.feels_like)}°C</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Wind: {data.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}
