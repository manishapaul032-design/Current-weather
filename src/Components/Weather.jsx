import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState("");
  const [error, setError] = useState("");

  const apiKey = "fbd5ded4911a1f5a03ed76ab6d6776b2"; 

  const CurrentWeather = async () => {
    if (!city) return;
    try {
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric` );
      setData(response.data);
      setError("");
      
    } catch (err) {
      setError("City not found!");
      setData(null);
    }
  };

   const oncitychange=(e) => {
    setCity(e.target.value);
   }
    

  return (
    <div>
      <h2>Weather App</h2>
      <input type="text" value={city} onChange={oncitychange} placeholder="Enter city name"/>
      <button onClick={CurrentWeather}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div >
          <h3>{data.name}</h3>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Condition: {data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
