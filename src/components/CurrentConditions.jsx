import { motion } from 'framer-motion'
import { Droplets, Wind, Gauge, Sun } from 'lucide-react'
import { WeatherIcon } from './WeatherIcon'
import { formatTemp, formatDate, windDirectionLabel } from '../utils/format'

export default function CurrentConditions({
  cityLabel,
  current,
  icon,
  label,
  unit,
  textClass,
  mutedClass,
  cardClass,
}) {
  return (
    <div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`font-body text-sm ${mutedClass}`}
      >
        {formatDate(current.time)}
      </motion.p>

      <div className="mt-1 flex items-center justify-between">
        <div>
          <h1 className={`font-display text-3xl font-semibold ${textClass}`}>{cityLabel}</h1>
          <p className={`mt-1 font-body text-base ${mutedClass}`}>{label}</p>
        </div>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          className={textClass}
        >
          <WeatherIcon icon={icon} size={72} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-2 flex items-end gap-3"
      >
        <span className={`font-display text-7xl font-medium leading-none ${textClass}`}>
          {formatTemp(current.temperature_2m, unit)}°
        </span>
        <span className={`mb-2 font-body text-base ${mutedClass}`}>
          Feels like {formatTemp(current.apparent_temperature, unit)}°
        </span>
      </motion.div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile
          icon={<Droplets className="h-4 w-4" />}
          label="Humidity"
          value={`${Math.round(current.relative_humidity_2m)}%`}
          cardClass={cardClass}
          textClass={textClass}
          mutedClass={mutedClass}
        />
        <StatTile
          icon={<Wind className="h-4 w-4" />}
          label="Wind"
          value={`${Math.round(current.wind_speed_10m)} km/h ${windDirectionLabel(current.wind_direction_10m)}`}
          cardClass={cardClass}
          textClass={textClass}
          mutedClass={mutedClass}
        />
        <StatTile
          icon={<Gauge className="h-4 w-4" />}
          label="Pressure"
          value={`${Math.round(current.surface_pressure)} hPa`}
          cardClass={cardClass}
          textClass={textClass}
          mutedClass={mutedClass}
        />
        <StatTile
          icon={<Sun className="h-4 w-4" />}
          label="UV Index"
          value={`${Math.round(current.uv_index ?? 0)}`}
          cardClass={cardClass}
          textClass={textClass}
          mutedClass={mutedClass}
        />
      </div>
    </div>
  )
}

function StatTile({ icon, label, value, cardClass, textClass, mutedClass }) {
  return (
    <div className={`rounded-xl px-3 py-3 ${cardClass}`}>
      <div className={`mb-1 flex items-center gap-1.5 ${mutedClass}`}>
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-wide">{label}</span>
      </div>
      <span className={`font-mono text-sm font-medium ${textClass}`}>{value}</span>
    </div>
  )
}
