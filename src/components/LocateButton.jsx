import { useState } from 'react';

const GEO_ERRORS = {
  1: 'Location permission was denied. You can still search for a city.',
  2: 'Your location could not be found.',
  3: 'Finding your location took too long. Try again.',
};

// Bonus: navigator.geolocation. Clicking is a user event, so this is a handler, not an effect.
function LocateButton({ onLocate }) {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  if (!('geolocation' in navigator)) return null;

  const locate = () => {
    setStatus('loading');
    setMessage('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setStatus('idle');
        onLocate({
          name: 'My location',
          region: `${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)}`,
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
      },
      (err) => {
        setStatus('error');
        setMessage(GEO_ERRORS[err.code] ?? 'Your location could not be found.');
      },
      { timeout: 10000, maximumAge: 600000 }
    );
  };

  return (
    <div className="block">
      <button type="button" className="secondary" onClick={locate} disabled={status === 'loading'}>
        {status === 'loading' ? 'Finding you…' : '📍 Use my location'}
      </button>
      <p className="field-error" aria-live="polite">{message}</p>
    </div>
  );
}

export default LocateButton;
