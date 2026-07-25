import { motion } from 'framer-motion'

// Hand-crafted weather icons, animated with subtle motion loops.
// Kept intentionally simple/geometric to match the editorial "sky instrument" aesthetic.

export function WeatherIcon({ icon, size = 64, className = '' }) {
  const props = { width: size, height: size, viewBox: '0 0 64 64', className }

  switch (icon) {
    case 'sun':
      return (
        <svg {...props}>
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
            style={{ originX: '32px', originY: '32px' }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x="30.5"
                y="4"
                width="3"
                height="9"
                rx="1.5"
                fill="currentColor"
                transform={`rotate(${i * 45} 32 32)`}
                opacity="0.85"
              />
            ))}
          </motion.g>
          <motion.circle
            cx="32"
            cy="32"
            r="13"
            fill="currentColor"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            style={{ originX: '32px', originY: '32px' }}
          />
        </svg>
      )

    case 'cloud-sun':
      return (
        <svg {...props}>
          <g transform="translate(-4,-4)">
            {Array.from({ length: 6 }).map((_, i) => (
              <rect
                key={i}
                x="29.5"
                y="6"
                width="2.6"
                height="7"
                rx="1.3"
                fill="currentColor"
                opacity="0.7"
                transform={`rotate(${i * 60} 31 24)`}
              />
            ))}
            <circle cx="31" cy="24" r="10" fill="currentColor" opacity="0.9" />
          </g>
          <motion.path
            d="M20 44a9 9 0 0 1 8.6-12 11 11 0 0 1 21 3.5A8 8 0 0 1 48 51H23a8 8 0 0 1-3-15.4z"
            fill="currentColor"
            animate={{ x: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          />
        </svg>
      )

    case 'cloud':
      return (
        <svg {...props}>
          <motion.path
            d="M16 42a11 11 0 0 1 10.3-14.6A13 13 0 0 1 51 30a9.5 9.5 0 0 1-2.5 18.7H23A9.4 9.4 0 0 1 16 42z"
            fill="currentColor"
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
          />
        </svg>
      )

    case 'fog':
      return (
        <svg {...props}>
          <path
            d="M18 26a10 10 0 0 1 9.5-13A12 12 0 0 1 50 16a8.6 8.6 0 0 1-1.6 17H24a8.5 8.5 0 0 1-6-7z"
            fill="currentColor"
            opacity="0.85"
          />
          {[36, 44, 52].map((y, i) => (
            <motion.rect
              key={y}
              x="12"
              y={y}
              width="40"
              height="3"
              rx="1.5"
              fill="currentColor"
              opacity={0.5 - i * 0.1}
              animate={{ x: [12, 16, 12] }}
              transition={{ repeat: Infinity, duration: 4 + i, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      )

    case 'drizzle':
    case 'rain':
      return (
        <svg {...props}>
          <path
            d="M16 30a10 10 0 0 1 9.5-13A12 12 0 0 1 48 20a8.6 8.6 0 0 1-1.6 17H23a8.5 8.5 0 0 1-7-7z"
            fill="currentColor"
          />
          {[20, 30, 40].map((x, i) => (
            <motion.line
              key={x}
              x1={x}
              y1="42"
              x2={x - 4}
              y2="54"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.8"
              animate={{ y1: [42, 46, 42], y2: [54, 58, 54], opacity: [0.9, 0.3, 0.9] }}
              transition={{ repeat: Infinity, duration: 1, delay: i * 0.2, ease: 'easeIn' }}
            />
          ))}
        </svg>
      )

    case 'snow':
      return (
        <svg {...props}>
          <path
            d="M16 28a10 10 0 0 1 9.5-13A12 12 0 0 1 48 18a8.6 8.6 0 0 1-1.6 17H23a8.5 8.5 0 0 1-7-7z"
            fill="currentColor"
          />
          {[20, 32, 44].map((x, i) => (
            <motion.g
              key={x}
              animate={{ y: [40, 54, 40] }}
              transition={{ repeat: Infinity, duration: 3, delay: i * 0.4, ease: 'easeInOut' }}
            >
              <circle cx={x} cy="0" r="2.4" fill="currentColor" opacity="0.85" />
            </motion.g>
          ))}
        </svg>
      )

    case 'storm':
      return (
        <svg {...props}>
          <path
            d="M16 28a10 10 0 0 1 9.5-13A12 12 0 0 1 48 18a8.6 8.6 0 0 1-1.6 17H23a8.5 8.5 0 0 1-7-7z"
            fill="currentColor"
          />
          <motion.path
            d="M33 34l-7 12h6l-4 10 11-14h-6l4-8z"
            fill="currentColor"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          />
        </svg>
      )

    default:
      return (
        <svg {...props}>
          <circle cx="32" cy="32" r="14" fill="currentColor" opacity="0.7" />
        </svg>
      )
  }
}
