# Sky — Weather App

A professional-looking, frontend-focused weather app built as a portfolio project.
Live data comes from [Open-Meteo](https://open-meteo.com) — a free weather API that
requires no API key or signup.

## Features

- **Live city search** with debounced geocoding autocomplete
- **"Use my location"** via browser geolocation
- **Current conditions** — temperature, feels-like, humidity, wind, pressure, UV index
- **24-hour forecast strip** with precipitation probability
- **7-day forecast** with a min/max temperature range bar
- **Sunrise/sunset arc** showing the sun's position through the day
- **°C / °F toggle**
- **Recent searches**, saved to `localStorage` so they persist across visits
- **Dynamic background** — the sky gradient shifts based on current conditions
  (clear, cloudy, rain, snow, storm, fog) and time of day
- **Hand-drawn, animated SVG weather icons** (no generic icon pack) with subtle
  motion — spinning sun rays, falling rain/snow, flickering lightning
- Skeleton/loading states, error handling, fully responsive, respects
  `prefers-reduced-motion`

## Tech stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- lucide-react (small UI icons only — weather icons are custom SVG)
- Open-Meteo (geocoding + forecast API, no key required)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  api/weather.js           # Open-Meteo fetch calls + WMO weather code decoder
  components/
    WeatherIcon.jsx         # Hand-drawn animated SVG icons per condition
    SearchBar.jsx            # Debounced city autocomplete
    CurrentConditions.jsx    # Hero card: temp, condition, stat tiles
    HourlyStrip.jsx          # 24h horizontal scroll forecast
    DailyForecast.jsx        # 7-day list with temp range bars
    SunArc.jsx                # Sunrise/sunset position widget
    RecentCities.jsx          # Saved search chips
  utils/format.js            # Temp conversion, date formatting, sky theme logic
  App.jsx                     # Main state, data fetching, layout
  main.jsx                    # Entry point
```

## Deploying

Static Vite build — deploy `dist/` to Vercel, Netlify, or GitHub Pages. Both
Vercel and Netlify auto-detect Vite projects when connected to a GitHub repo.

## Notes for extending

- Add more locations to a "favorites" list separate from recents.
- Swap in a paid weather API (e.g. OpenWeatherMap) by replacing `src/api/weather.js`
  — keep the same return shape and the rest of the app won't need changes.
- Add a radar/map view using Leaflet + a tile provider.
