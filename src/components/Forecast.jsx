import React from "react";
import "../styles/Forecast.css";
import WeatherCard from "./WeatherCard";
import { ICON_URL } from "../utils/constants";

export default function Forecast({ data }) {
  if (!data) return null;
  debugger;
  const dailyForecast = data.list.reduce((acc, item) => {
    debugger;
    const date = new Date(item.dt * 1000).toLocaleDateString("en-US", {
      timeZone: "UTC",
    });
    console.log(acc);
    if (!acc[date]) {
      acc[date] = [];
    }
    console.log(acc);
    acc[date].push(item);
    console.log(acc);
    return acc;
  }, {});

  const forecastDays = Object.keys(dailyForecast).slice(1, 6);

  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-cards">
        {forecastDays.map((day) => {
          const dayData = dailyForecast[day][0]; // Take the first entry of the day
          return (
            <WeatherCard
              key={day}
              date={day}
              icon={`${ICON_URL}/${dayData.weather[0].icon}.png`}
              tempMax={Math.round(dayData.main.temp_max)}
              tempMin={Math.round(dayData.main.temp_min)}
              description={dayData.weather[0].description}
            />
          );
        })}
      </div>
    </div>
  );
}
