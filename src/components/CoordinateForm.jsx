import { useState } from 'react';

function validate(lat, lon) {
  const errors = {};
  const latitude = Number(lat);
  const longitude = Number(lon);
  if (lat.trim() === '' || Number.isNaN(latitude) || latitude < -90 || latitude > 90)
    errors.lat = 'Latitude must be a number from -90 to 90.';
  if (lon.trim() === '' || Number.isNaN(longitude) || longitude < -180 || longitude > 180)
    errors.lon = 'Longitude must be a number from -180 to 180.';
  return errors;
}

// Latitude + longitude input, checked before it ever reaches the API
function CoordinateForm({ onSubmit }) {
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(lat, lon);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    const latitude = Number(lat);
    const longitude = Number(lon);
    onSubmit({ name: `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`, region: 'Coordinates', latitude, longitude });
  };

  return (
    <details className="block">
      <summary>Use coordinates instead</summary>
      <form className="coords" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="lat">Latitude</label>
          <input id="lat" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="37.57"
            aria-invalid={!!errors.lat} aria-describedby="lat-error" />
          <p id="lat-error" className="field-error">{errors.lat}</p>
        </div>
        <div>
          <label htmlFor="lon">Longitude</label>
          <input id="lon" inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} placeholder="126.98"
            aria-invalid={!!errors.lon} aria-describedby="lon-error" />
          <p id="lon-error" className="field-error">{errors.lon}</p>
        </div>
        <button type="submit">Show weather</button>
      </form>
    </details>
  );
}

export default CoordinateForm;
