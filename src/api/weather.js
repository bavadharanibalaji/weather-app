const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1'
const WEATHER_BASE = 'https://api.open-meteo.com/v1'

export async function searchCities(query) {
  if (!query || query.trim().length < 2) return []
  const r = await fetch(
    `${GEO_BASE}/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`,
  )
  const data = await r.json()
  return (data.results || []).map((c) => ({
    id: `${c.latitude}-${c.longitude}`,
    name: c.name,
    admin1: c.admin1,
    country: c.country,
    latitude: c.latitude,
    longitude: c.longitude,
    timezone: c.timezone,
  }))
}

export async function fetchWeather(latitude, longitude, timezone = 'auto') {
  const params = new URLSearchParams({
    latitude,
    longitude,
    timezone,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'surface_pressure',
      'uv_index',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code', 'precipitation_probability'].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'precipitation_probability_max',
      'uv_index_max',
    ].join(','),
    forecast_days: '7',
  })
  const r = await fetch(`${WEATHER_BASE}/forecast?${params.toString()}`)
  if (!r.ok) throw new Error('Weather fetch failed')
  return r.json()
}

// WMO weather interpretation codes -> condition label + icon key
export function decodeWeatherCode(code) {
  const map = {
    0: { label: 'Clear sky', icon: 'sun' },
    1: { label: 'Mainly clear', icon: 'sun' },
    2: { label: 'Partly cloudy', icon: 'cloud-sun' },
    3: { label: 'Overcast', icon: 'cloud' },
    45: { label: 'Fog', icon: 'fog' },
    48: { label: 'Depositing rime fog', icon: 'fog' },
    51: { label: 'Light drizzle', icon: 'drizzle' },
    53: { label: 'Drizzle', icon: 'drizzle' },
    55: { label: 'Dense drizzle', icon: 'drizzle' },
    56: { label: 'Freezing drizzle', icon: 'drizzle' },
    57: { label: 'Dense freezing drizzle', icon: 'drizzle' },
    61: { label: 'Slight rain', icon: 'rain' },
    63: { label: 'Rain', icon: 'rain' },
    65: { label: 'Heavy rain', icon: 'rain' },
    66: { label: 'Freezing rain', icon: 'rain' },
    67: { label: 'Heavy freezing rain', icon: 'rain' },
    71: { label: 'Slight snow', icon: 'snow' },
    73: { label: 'Snow', icon: 'snow' },
    75: { label: 'Heavy snow', icon: 'snow' },
    77: { label: 'Snow grains', icon: 'snow' },
    80: { label: 'Slight rain showers', icon: 'rain' },
    81: { label: 'Rain showers', icon: 'rain' },
    82: { label: 'Violent rain showers', icon: 'rain' },
    85: { label: 'Slight snow showers', icon: 'snow' },
    86: { label: 'Heavy snow showers', icon: 'snow' },
    95: { label: 'Thunderstorm', icon: 'storm' },
    96: { label: 'Thunderstorm w/ hail', icon: 'storm' },
    99: { label: 'Thunderstorm w/ heavy hail', icon: 'storm' },
  }
  return map[code] || { label: 'Unknown', icon: 'cloud' }
}
