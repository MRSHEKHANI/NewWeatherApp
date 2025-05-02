import './App.css';
import { useState } from "react";
import useWeather from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';

function App() {
  const [city, setCity] = useState("");
  const { weather, forecast, loading, error } = useWeather(city);

  const handleSearch = (searchCity) => {
    debugger;
    setCity(searchCity);
  }

  return (
    <div className="App">
      <h1>Weather Forecast</h1>
      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && <CurrentWeather data={weather} />}
      {forecast && <Forecast data={forecast} />}
    </div>
  );
}

export default App;
