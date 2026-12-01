import { describeWeather } from '../weatherCodes';

// Shows one of three states: loading, error, or the weather itself
function WeatherCard({ place, status, weather, error, onRetry }) {
  return (
    <section className="weather" aria-labelledby="place-heading" aria-busy={status === 'loading'}>
      <h2 id="place-heading" className="place">
        {place.name}
        {place.region && <span className="region">{place.region}</span>}
      </h2>

      {status === 'error' && (
        <div className="error-box" role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry}>Try again</button>
        </div>
      )}

      {status === 'loading' && <p className="loading" role="status">Loading the weather for {place.name}…</p>}

      {status === 'success' && <Reading weather={weather} />}
    </section>
  );
}

function Reading({ weather }) {
  const { label, icon } = describeWeather(weather.weather_code, weather.is_day);
  const time = weather.time.slice(11, 16);   // "2026-12-02T14:15" is already local to the place

  return (
    <div className="reading">
      <p className="temp">
        <span className="icon" aria-hidden="true">{icon}</span>
        {weather.temperature_2m.toFixed(1)} °C
      </p>
      <p className="condition">{label}</p>
      <dl className="details">
        <div><dt>Wind</dt><dd>{weather.wind_speed_10m.toFixed(1)} km/h</dd></div>
        <div><dt>Feels like</dt><dd>{weather.apparent_temperature.toFixed(1)} °C</dd></div>
        <div><dt>Humidity</dt><dd>{weather.relative_humidity_2m} %</dd></div>
      </dl>
      <p className="hint">Reading taken at {time} local time ({weather.timezone})</p>
    </div>
  );
}

export default WeatherCard;
