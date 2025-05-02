import "../styles/WeatherCard.css";

const WeatherCard = ({ date, icon, tempMax, tempMin, description }) => {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="weather-card">
      <h4>{formattedDate}</h4>
      <img src={icon} alt={description} />
      <div className="temp-range">
        <span className="temp-max">{tempMax}°</span>
        <span className="temp-min">{tempMin}°</span>
      </div>
      <p>{description}</p>
    </div>
  );
};

export default WeatherCard;
