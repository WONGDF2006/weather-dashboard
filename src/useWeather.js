import { useEffect, useState } from 'react';
import { fetchWeather } from './api';

// Fetches the current weather whenever the coordinates change.
// The cleanup aborts the previous request, so a slow old answer can never replace a newer one.
export default function useWeather(latitude, longitude, retryKey) {
  const key = `${latitude},${longitude},${retryKey}`;
  const [result, setResult] = useState({ key: null, weather: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const weather = await fetchWeather(latitude, longitude, controller.signal);
        setResult({ key, weather, error: null });
      } catch (err) {
        if (err.name === 'AbortError') return;   // cancelled on purpose: ignore
        setResult({ key, weather: null, error: err.message });
      }
    }
    load();

    return () => controller.abort();
  }, [latitude, longitude, key]);

  // Derived, not stored: if the last result is for other coordinates, the new one is still loading.
  const status = result.key !== key ? 'loading' : result.error ? 'error' : 'success';
  return { status, weather: result.weather, error: result.error };
}
