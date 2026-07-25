import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function RecentCities({ cities, onSelect, onRemove, textClass, mutedClass, cardClass }) {
  if (!cities.length) return null

  return (
    <div className="flex flex-wrap gap-2">
      {cities.map((city) => (
        <motion.div
          key={city.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`flex items-center gap-1.5 rounded-full py-1 pl-3 pr-1.5 ${cardClass}`}
        >
          <button
            onClick={() => onSelect(city)}
            className={`font-body text-xs ${textClass}`}
          >
            {city.name}
          </button>
          <button
            onClick={() => onRemove(city.id)}
            aria-label={`Remove ${city.name}`}
            className={`rounded-full p-0.5 ${mutedClass} hover:opacity-70`}
          >
            <X className="h-3 w-3" />
          </button>
        </motion.div>
      ))}
    </div>
  )
}
