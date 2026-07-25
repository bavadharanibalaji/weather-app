import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LocateFixed, Loader2 } from 'lucide-react'
import { fetchWeather, decodeWeatherCode } from './api/weather'
import { getSkyTheme } from './utils/format'
import SearchBar from './components/SearchBar'
import CurrentConditions from './components/CurrentConditions'
import HourlyStrip from './components/HourlyStrip'
import DailyForecast from './components/DailyForecast'
import SunArc from './components/SunArc'
import RecentCities from './components/RecentCities'

const DEFAULT_CITY = {
  id: 'default',
  name: 'New York',
  admin1: 'New York',
  country: 'United States',
  latitude: 40.7128,
  longitude: -74.006,
  timezone: 'America/New_York',
}

const RECENTS_KEY = 'sky-weather-recents'

export default function App() {
  const [city, setCity] = useState(DEFAULT_CITY)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [unit, setUnit] = useState('C')
  const [recents, setRecents] = useState([])
  const [locating, setLocating] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENTS_KEY) || '[]')
      setRecents(saved)
    } catch {
      setRecents([])
    }
  }, [])

  const loadWeather = useCallback(async (targetCity) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWeather(targetCity.latitude, targetCity.longitude, targetCity.timezone || 'auto')
      setWeather(data)
    } catch (e) {
      setError('Could not load weather for this location.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadWeather(city)
  }, [city, loadWeather])

  function handleSelectCity(newCity) {
    setCity(newCity)
    const next = [newCity, ...recents.filter((c) => c.id !== newCity.id)].slice(0, 6)
    setRecents(next)
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next))
  }

  function handleRemoveRecent(id) {
    const next = recents.filter((c) => c.id !== id)
    setRecents(next)
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next))
  }

  function handleUseLocation() {
    if (!navigator.geolocation) return
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        handleSelectCity({
          id: `${latitude}-${longitude}`,
          name: 'My Location',
          admin1: '',
          country: '',
          latitude,
          longitude,
          timezone: 'auto',
        })
        setLocating(false)
      },
      () => setLocating(false),
      { timeout: 8000 },
    )
  }

  const icon = weather ? decodeWeatherCode(weather.current.weather_code).icon : 'sun'
  const isDay = weather ? !!weather.current.is_day : true
  const theme = getSkyTheme(icon, isDay)

  const cityLabel = city.admin1 && city.country
    ? `${city.name}, ${city.admin1 === city.name ? city.country : city.admin1}`
    : city.name

  return (
    <div
      className="min-h-screen transition-all duration-700"
      style={{ background: theme.gradient }}
    >
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            onSelectCity={handleSelectCity}
            textClass={theme.textClass}
            mutedClass={theme.mutedClass}
            cardClass={theme.cardClass}
          />
          <div className="flex items-center gap-2">
            <button
              onClick={handleUseLocation}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 ${theme.cardClass}`}
              aria-label="Use my location"
            >
              {locating ? (
                <Loader2 className={`h-4 w-4 animate-spin ${theme.textClass}`} />
              ) : (
                <LocateFixed className={`h-4 w-4 ${theme.textClass}`} />
              )}
            </button>
            <div className={`flex overflow-hidden rounded-full ${theme.cardClass}`}>
              <button
                onClick={() => setUnit('C')}
                className={`px-3 py-2 font-mono text-xs font-medium transition ${
                  unit === 'C' ? 'bg-coral text-white' : theme.textClass
                }`}
              >
                °C
              </button>
              <button
                onClick={() => setUnit('F')}
                className={`px-3 py-2 font-mono text-xs font-medium transition ${
                  unit === 'F' ? 'bg-coral text-white' : theme.textClass
                }`}
              >
                °F
              </button>
            </div>
          </div>
        </div>

        {recents.length > 0 && (
          <div className="mb-6">
            <RecentCities
              cities={recents}
              onSelect={handleSelectCity}
              onRemove={handleRemoveRecent}
              textClass={theme.textClass}
              mutedClass={theme.mutedClass}
              cardClass={theme.cardClass}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center gap-3 py-24"
            >
              <Loader2 className={`h-8 w-8 animate-spin ${theme.textClass}`} />
              <p className={`font-body text-sm ${theme.mutedClass}`}>Fetching live conditions...</p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center gap-2 py-24 text-center"
            >
              <p className={`font-body text-sm ${theme.textClass}`}>{error}</p>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-5"
            >
              <CurrentConditions
                cityLabel={cityLabel}
                current={weather.current}
                icon={icon}
                label={decodeWeatherCode(weather.current.weather_code).label}
                unit={unit}
                textClass={theme.textClass}
                mutedClass={theme.mutedClass}
                cardClass={theme.cardClass}
              />

              <HourlyStrip
                hourly={weather.hourly}
                unit={unit}
                textClass={theme.textClass}
                mutedClass={theme.mutedClass}
                cardClass={theme.cardClass}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-[1fr_260px]">
                <DailyForecast
                  daily={weather.daily}
                  unit={unit}
                  textClass={theme.textClass}
                  mutedClass={theme.mutedClass}
                  cardClass={theme.cardClass}
                />
                <SunArc
                  sunrise={weather.daily.sunrise[0]}
                  sunset={weather.daily.sunset[0]}
                  textClass={theme.textClass}
                  mutedClass={theme.mutedClass}
                  cardClass={theme.cardClass}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className={`mt-10 text-center font-mono text-[11px] ${theme.mutedClass}`}>
          Data via Open-Meteo · Demo project
        </p>
      </div>
    </div>
  )
}
