import React, { useEffect, useState } from "react";
import './weather.css';
import axios from "axios";
import search_icon from "../assets/search.png";
import sun_icon from "../assets/sun.png";
import humidity_icon from "../assets/humidity.png";
import wind_icon from "../assets/wind.png";
import fog_icon from "../assets/fog.png";
import sunny_icon from "../assets/sunny.png";
import rain_icon from "../assets/rain.png";

const Weather = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState("");
  const [error, setError] = useState("");
  const [image, setImage] = useState("");

  const apiKey = "fbd5ded4911a1f5a03ed76ab6d6776b2"; 
 useEffect(()=>{
  console.log(data.weather);
     if(data.weather?.[0]?.main=="Mist"){
      setImage(fog_icon);
     }else if(data.weather?.[0]?.main=="Sunny"){
      setImage(sunny_icon);
     }else if(data.weather?.[0]?.main=="Rainy"){
      setImage(rain_icon);
     }else if(data.weather?.[0]?.main=="Sunny"){
      setImage(sunny_icon);
     }
   })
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
    <div className="weather">
      <div className="search-bar">
      <input type="text" value={city} onChange={oncitychange} placeholder="Enter city name"/>
      <button onClick={CurrentWeather}>
        <img src={search_icon} alt=""/>
      </button>
      </div>

      <img src={sun_icon} alt="" className="weather-icon"/>
      <p className="temperature">{data.temperature}</p>
      <p className="location">{data.name}</p>

      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt=""/>
          <div>
            <p>{data?.main?.humidity}%</p>
            <span>Humidity</span>
          </div>
        </div>

        <div className="col">
          <img src={wind_icon} alt=""/>
          <div>
            <p>{data?.wind?.speed}km/h</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div >
          <h3>{data.name}</h3>
          <p>temperature: {data.temperature}°C</p>
          <p>Humidity: {data?.main?.humidity}%</p>
          <p>Wind Speed: {data?.wind?.speed} km/h</p>
          <p>Condition: {data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
