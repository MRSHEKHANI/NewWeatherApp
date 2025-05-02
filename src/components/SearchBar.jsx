import React, { useState } from "react";
import "../styles/SearchBar.css";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");
  const handleSubmit = (e) => {
    debugger;
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
    }
  };
  return (
    <div>
      <div className="search-bar">
        <input
          type="text"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
          }}
          placeholder="Enter city name"
        />
        <button onClick={handleSubmit} type="submit">
          Search
        </button>
      </div>
    </div>
  );
}
