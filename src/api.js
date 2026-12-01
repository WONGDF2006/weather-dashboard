// Open-Meteo: free, no API key. Both functions take an AbortSignal so an effect's cleanup can cancel them.
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// Turns any failed request into one readable message
async function getJson(url, signal) {
  let res;
  try {
    res = await fetch(url, { signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('Could not reach the weather service. Check your internet connection.');
  }
  if (res.status === 429) throw new Error('Too many requests (rate limit). Wait a minute and try again.');
  const data = await res.json().catch(() => null);
  if (!res.ok || data?.error) {
    // Open-Meteo answers bad coordinates with 400 and a "reason"
    throw new Error(data?.reason ? `The weather service rejected the request: ${data.reason}` : `The weather service answered with an error (${res.status}).`);
  }
  return data;
}

export async function searchCity(name, signal) {
  const params = new URLSearchParams({ name, count: '5', language: 'en', format: 'json' });
  const data = await getJson(`${GEOCODING_URL}?${params}`, signal);
  return (data.results ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    region: [r.admin1, r.country].filter(Boolean).join(', '),
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

export async function fetchWeather(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day',
    wind_speed_unit: 'kmh',
    timezone: 'auto',
  });
  const data = await getJson(`${FORECAST_URL}?${params}`, signal);
  return { ...data.current, timezone: data.timezone };
}
