import React, { useState, useEffect } from 'react';
import './App.css';

const statesData = {
  US: ['California', 'Texas', 'New York'],
  CA: ['Ontario', 'Quebec', 'British Columbia'],
  MX: ['Mexico City', 'Jalisco', 'Nuevo Leon'],
};

function App() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState('');

  useEffect(() => {
    const handleCountrySelected = (event) => {
      const country = event.detail;
      setSelectedCountry(country);
      setStates(statesData[country] || []);
      setSelectedState('');
    };

    window.addEventListener('countrySelected', handleCountrySelected);

    return () => {
      window.removeEventListener('countrySelected', handleCountrySelected);
    };
  }, []);

  const handleStateChange = (event) => {
    const state = event.target.value;
    setSelectedState(state);
    window.dispatchEvent(new CustomEvent('stateSelected', { detail: { country: selectedCountry, state } }));
  };

  return (
    <div className="state-manager">
      <h2>State Manager</h2>
      {selectedCountry && (
        <div>
          <label htmlFor="state">Select State in {selectedCountry}: </label>
          <select id="state" value={selectedState} onChange={handleStateChange}>
            <option value="">-- Select State --</option>
            {states.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default App;