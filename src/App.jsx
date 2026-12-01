import { useEffect, useState } from 'react';
import CitySearch from './components/CitySearch';
import CoordinateForm from './components/CoordinateForm';
import LocateButton from './components/LocateButton';
import WeatherCard from './components/WeatherCard';
import useWeather from './useWeather';

const SEOUL = { name: 'Seoul', region: 'South Korea', latitude: 37.566, longitude: 126.9784 };
const STORAGE_KEY = 'weather-dashboard:place';

// Lazy initializer: localStorage is read once, on the first render only
function loadSavedPlace() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? SEOUL;
  } catch {
    return SEOUL;
  }
}

function App() {
  const [place, setPlace] = useState(loadSavedPlace);
  const [retryKey, setRetryKey] = useState(0);
  const { status, weather, error } = useWeather(place.latitude, place.longitude, retryKey);

  // Remember the last place across refreshes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(place));
  }, [place]);

  // Keep the browser tab title in sync with what is on screen
  useEffect(() => {
    document.title = status === 'success'
      ? `${Math.round(weather.temperature_2m)}°C in ${place.name} · Weather Dashboard`
      : 'Weather Dashboard · WongDengFoong';
  }, [status, weather, place.name]);

  return (
    <main className="app">
      <header>
        <h1>Weather Dashboard</h1>
        <p className="subtitle">React effects homework · WongDengFoong · data from <a href="https://open-meteo.com/">Open-Meteo</a></p>
      </header>

      <div className="layout">
        <section className="panel" aria-labelledby="choose-heading">
          <h2 id="choose-heading">Choose a place</h2>
          <CitySearch onSelect={setPlace} />
          <CoordinateForm onSubmit={setPlace} />
          <LocateButton onLocate={setPlace} />
        </section>

        <WeatherCard
          place={place}
          status={status}
          weather={weather}
          error={error}
          onRetry={() => setRetryKey((k) => k + 1)}
        />
      </div>
    </main>
  );
}

export default App;
