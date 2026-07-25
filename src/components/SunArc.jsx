import { motion } from 'framer-motion'
import { formatClock } from '../utils/format'

export default function SunArc({ sunrise, sunset, textClass, mutedClass, cardClass }) {
  const now = new Date()
  const rise = new Date(sunrise)
  const set = new Date(sunset)
  const total = set - rise
  const elapsed = now - rise
  const progress = Math.min(Math.max(elapsed / total, 0), 1)

  // Position along a semicircle arc
  const angle = Math.PI * (1 - progress)
  const cx = 100
  const cy = 90
  const r = 70
  const sunX = cx - r * Math.cos(angle)
  const sunY = cy - r * Math.sin(angle)
  const isUp = progress > 0 && progress < 1

  return (
    <div className={`rounded-2xl p-4 ${cardClass}`}>
      <h2 className={`mb-2 font-body text-sm font-medium ${mutedClass}`}>Sunrise &amp; sunset</h2>
      <svg viewBox="0 0 200 100" className="w-full">
        <path
          d={`M 30 90 A 70 70 0 0 1 170 90`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 4"
          className={mutedClass}
          opacity="0.5"
        />
        {isUp && (
          <motion.circle
            cx={sunX}
            cy={sunY}
            r="5"
            fill="#FF8F65"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
        <circle cx="30" cy="90" r="2" className={textClass} fill="currentColor" />
        <circle cx="170" cy="90" r="2" className={textClass} fill="currentColor" />
      </svg>
      <div className="mt-1 flex justify-between">
        <div>
          <p className={`font-mono text-xs ${mutedClass}`}>Rise</p>
          <p className={`font-mono text-sm font-medium ${textClass}`}>{formatClock(sunrise)}</p>
        </div>
        <div className="text-right">
          <p className={`font-mono text-xs ${mutedClass}`}>Set</p>
          <p className={`font-mono text-sm font-medium ${textClass}`}>{formatClock(sunset)}</p>
        </div>
      </div>
    </div>
  )
}
