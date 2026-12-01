# Weather Dashboard

Week 12 homework (React Effects & `useEffect`) for Web Programming (Gachon University) — WongDengFoong, 202699475.

**Live demo:** https://wongdf2006.github.io/weather-dashboard/

A React dashboard that shows the current weather for any place, using the free
[Open-Meteo](https://open-meteo.com/) API (no API key). Search for a city, type a latitude and
longitude, or press **Use my location**.

## What it shows

Current temperature, a weather description (from the WMO `weather_code`), wind speed, "feels like"
temperature and humidity.

## How the effects work

| Where | Effect | Dependencies | Cleanup |
|---|---|---|---|
| `useWeather` | Fetches `/v1/forecast` for the chosen place | `[latitude, longitude, key]` | `controller.abort()` — a slow old request can never replace a newer one |
| `App` | Saves the last place to `localStorage` | `[place]` | none needed |
| `App` | Keeps the tab title in sync: `3°C in Seoul · Weather Dashboard` | `[status, weather, place.name]` | none needed |

- The async function is defined **inside** the effect and called straight away (the effect callback itself is not `async`).
- `loading` is not stored. The hook remembers which coordinates its last result belongs to; if that differs from the current place, the new answer is still loading.
- The last place is read once with a lazy initializer: `useState(loadSavedPlace)`.
- The city search and **Use my location** run in event handlers, not effects, because they respond to a click.

## Errors that are handled

| Problem | What the user sees |
|---|---|
| Network down | "Could not reach the weather service…" with a **Try again** button |
| Bad coordinates | Checked before fetching (latitude −90…90, longitude −180…180); a 400 from the API is shown with its reason |
| Rate limit (HTTP 429) | "Too many requests (rate limit). Wait a minute and try again." |
| Unknown city | "No place called "…" was found." |
| Location permission denied | A message next to the button; searching still works |

## Run it

```bash
npm install
npm run dev      # local development
npm run deploy   # build and publish to the gh-pages branch
```
