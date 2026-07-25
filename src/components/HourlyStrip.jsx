import { motion } from 'framer-motion'
import { WeatherIcon } from './WeatherIcon'
import { decodeWeatherCode } from '../api/weather'
import { formatTemp, formatHour } from '../utils/format'

export default function HourlyStrip({ hourly, unit, textClass, mutedClass, cardClass }) {
  // Find the index closest to "now" and show the next 24 hours from there
  const now = new Date()
  let startIdx = hourly.time.findIndex((t) => new Date(t) >= now)
  if (startIdx === -1) startIdx = 0
  const slice = hourly.time.slice(startIdx, startIdx + 24)

  return (
    <div className={`rounded-2xl p-4 ${cardClass}`}>
      <h2 className={`mb-3 font-body text-sm font-medium ${mutedClass}`}>24-hour forecast</h2>
      <div className="flex gap-4 overflow-x-auto pb-1">
        {slice.map((time, i) => {
          const idx = startIdx + i
          const { icon } = decodeWeatherCode(hourly.weather_code[idx])
          return (
            <motion.div
              key={time}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="flex shrink-0 flex-col items-center gap-1.5"
            >
              <span className={`font-mono text-xs ${mutedClass}`}>
                {i === 0 ? 'Now' : formatHour(time)}
              </span>
              <div className={textClass}>
                <WeatherIcon icon={icon} size={30} />
              </div>
              <span className={`font-mono text-sm font-medium ${textClass}`}>
                {formatTemp(hourly.temperature_2m[idx], unit)}°
              </span>
              <span className={`font-mono text-[10px] ${mutedClass}`}>
                {hourly.precipitation_probability[idx]}%
              </span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
