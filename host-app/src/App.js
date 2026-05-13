import React, { useState } from 'react';
import './App.css';

const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'MX', name: 'Mexico' },
];

function App() {
  const [selectedCountry, setSelectedCountry] = useState('');

  const handleCountryChange = (event) => {
    const country = event.target.value;
    setSelectedCountry(country);
    // Emit custom event
    window.dispatchEvent(new CustomEvent('countrySelected', { detail: country }));
  };

  return (
    <div className="App">
      <h1>Microfrontend Dashboard</h1>
      <div>
        <label htmlFor="country">Select Country: </label>
        <select id="country" value={selectedCountry} onChange={handleCountryChange}>
          <option value="">-- Select Country --</option>
          {countries.map(country => (
            <option key={country.code} value={country.code}>{country.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default App;
