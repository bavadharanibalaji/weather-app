import { motion } from 'framer-motion'
import { WeatherIcon } from './WeatherIcon'
import { decodeWeatherCode } from '../api/weather'
import { formatTemp, formatDay } from '../utils/format'

export default function DailyForecast({ daily, unit, textClass, mutedClass, cardClass }) {
  const allMax = daily.temperature_2m_max
  const allMin = daily.temperature_2m_min
  const rangeMax = Math.max(...allMax)
  const rangeMin = Math.min(...allMin)
  const span = rangeMax - rangeMin || 1

  return (
    <div className={`rounded-2xl p-4 ${cardClass}`}>
      <h2 className={`mb-3 font-body text-sm font-medium ${mutedClass}`}>7-day forecast</h2>
      <ul className="flex flex-col divide-y divide-white/10">
        {daily.time.map((date, i) => {
          const { icon, label } = decodeWeatherCode(daily.weather_code[i])
          const max = allMax[i]
          const min = allMin[i]
          const leftPct = ((min - rangeMin) / span) * 100
          const widthPct = ((max - min) / span) * 100

          return (
            <motion.li
              key={date}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="grid grid-cols-[52px_36px_1fr_auto] items-center gap-3 py-2.5 sm:grid-cols-[64px_36px_1fr_90px]"
            >
              <span className={`font-body text-sm font-medium ${textClass}`}>
                {i === 0 ? 'Today' : formatDay(date)}
              </span>
              <div className={textClass}>
                <WeatherIcon icon={icon} size={26} />
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <span className={`w-8 text-right font-mono text-xs ${mutedClass}`}>
                  {formatTemp(min, unit)}°
                </span>
                <div className="relative h-1.5 flex-1 rounded-full bg-white/15">
                  <div
                    className="absolute h-1.5 rounded-full bg-coral"
                    style={{ left: `${leftPct}%`, width: `${Math.max(widthPct, 6)}%` }}
                  />
                </div>
                <span className={`w-8 font-mono text-xs ${textClass}`}>{formatTemp(max, unit)}°</span>
              </div>
              <div className="flex items-center justify-end gap-2 sm:hidden">
                <span className={`font-mono text-xs ${mutedClass}`}>{formatTemp(min, unit)}°</span>
                <span className={`font-mono text-sm font-medium ${textClass}`}>
                  {formatTemp(max, unit)}°
                </span>
              </div>
              <span className={`hidden text-right font-body text-xs ${mutedClass} sm:block`}>
                {label}
              </span>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
