import React, { useState, useEffect } from 'react';
import './App.css';

const weatherData = {
  US: {
    California: 'Sunny, 75°F',
    Texas: 'Hot, 90°F',
    'New York': 'Cloudy, 65°F',
  },
  CA: {
    Ontario: 'Rainy, 60°F',
    Quebec: 'Snowy, 30°F',
    'British Columbia': 'Foggy, 50°F',
  },
  MX: {
    'Mexico City': 'Warm, 80°F',
    Jalisco: 'Sunny, 85°F',
    'Nuevo Leon': 'Clear, 78°F',
  },
};

function App() {
  const [selectedData, setSelectedData] = useState(null);

  useEffect(() => {
    const handleStateSelected = (event) => {
      const { country, state } = event.detail;
      const weather = weatherData[country]?.[state] || 'Weather data not available';
      setSelectedData({ country, state, weather });
    };

    window.addEventListener('stateSelected', handleStateSelected);

    return () => {
      window.removeEventListener('stateSelected', handleStateSelected);
    };
  }, []);

  return (
    <div className="weather-reporter">
      <h2>Weather Reporter</h2>
      {selectedData && (
        <div>
          <p>Country: {selectedData.country}</p>
          <p>State: {selectedData.state}</p>
          <p>Weather: {selectedData.weather}</p>
        </div>
      )}
    </div>
  );
}

export default App;