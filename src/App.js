import React, {useState} from 'react';
import axios from 'axios';


function App() {
  const [data, setData] = useState({});
  const [location, setLocation] = useState('');  
  
  const searchLocation = async (event) => {
    if (event.key === 'Enter') {
      const url1=`https://api.openweathermap.org/geo/1.0/direct?q=${location}&appid=013728daa712890ee0dadb752da8a9ba`
      const locationData=await axios.get(url1);

      const lat=locationData.data[0].lat;
      const lon=locationData.data[0].lon;     

      const url=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=013728daa712890ee0dadb752da8a9ba`
      const weatherData=await axios.get(url);
      setData(weatherData.data);
      console.log(weatherData.data);
      
      setLocation('');
    }
  }


  return (
    <div className="app">
      <div className="search">
        <input 
        value={location}
        onChange={event => setLocation(event.target.value)}
        onKeyPress={searchLocation}
        placeholder="Enter Location"
        type="text"
        />
      </div>
      <div className="container">      
        <div className="top">
          <div className="Location">
            <p>{data.name}</p>
          </div>

          <div className="temp">
            {data.main ? <h1>{data.main.temp} °C</h1> : null}
            
          </div>

          <div className="description">
            {data.weather ? <p>{data.weather[0].main}</p> : null }
          </div>

        </div>

        {data.name!== undefined &&
          <div className="bottom">
            <div className="feels">
              <p>Feels like</p>
              {data.main ? <p className='bold'>{data.main.feels_like} °C</p> : null  }
            </div>

            <div className="humidity">
              <p>Humidity</p>
              {data.main ? <p className='bold'>{data.main.humidity} %</p> : null }
            </div>

            <div className="wind">
              <p>Wind Speed</p>
              {data.wind ? <p className='bold'>{data.wind.speed} MPH</p> : null }
            </div>
          </div>
        }
      </div>
    </div>
  );
}

export default App;
