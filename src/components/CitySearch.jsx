import { useRef, useState } from 'react';
import { searchCity } from '../api';

// Searching is a response to a user event (submit), so it lives in the handler, not in an effect.
function CitySearch({ onSelect }) {
  const [query, setQuery] = useState('');
  const [matches, setMatches] = useState([]);
  const [status, setStatus] = useState('idle');   // idle | loading | done | error
  const [message, setMessage] = useState('');
  const controllerRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = query.trim();
    if (name.length < 2) {
      setStatus('error');
      setMessage('Type at least 2 letters of a city name.');
      return;
    }

    controllerRef.current?.abort();   // a newer search replaces an older one
    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus('loading');
    setMessage('');

    try {
      const results = await searchCity(name, controller.signal);
      if (results.length === 0) {
        setMatches([]);
        setStatus('error');
        setMessage(`No place called “${name}” was found. Check the spelling.`);
        return;
      }
      setMatches(results);
      setStatus('done');
      onSelect(results[0]);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setStatus('error');
      setMessage(err.message);
    }
  };

  return (
    <div className="block">
      <form className="row" onSubmit={handleSubmit} role="search">
        <label htmlFor="city" className="visually-hidden">City name</label>
        <input
          id="city"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="City name, e.g. Busan"
          autoComplete="off"
          aria-invalid={status === 'error'}
          aria-describedby="city-message"
        />
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Searching…' : 'Search'}
        </button>
      </form>
      <p id="city-message" className="field-error" aria-live="polite">{message}</p>

      {matches.length > 1 && (
        <div className="matches">
          <p className="hint">Not the right one? Other matches:</p>
          <ul>
            {matches.slice(1).map((m) => (
              <li key={m.id}>
                <button type="button" className="link-button" onClick={() => onSelect(m)}>
                  {m.name}{m.region && `, ${m.region}`}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CitySearch;
