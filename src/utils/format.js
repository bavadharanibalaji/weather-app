export function cToF(c) {
  return (c * 9) / 5 + 32
}

export function formatTemp(celsius, unit) {
  const val = unit === 'F' ? cToF(celsius) : celsius
  return Math.round(val)
}

export function formatHour(isoString, timezone) {
  const d = new Date(isoString)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })
}

export function formatDay(isoString) {
  const d = new Date(isoString)
  return d.toLocaleDateString('en-US', { weekday: 'short' })
}

export function formatDate(isoString) {
  const d = new Date(isoString)
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

export function formatClock(isoString) {
  const d = new Date(isoString)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

// Returns a CSS gradient + text color scheme based on condition + day/night
export function getSkyTheme(icon, isDay) {
  if (!isDay) {
    return {
      gradient: 'linear-gradient(180deg, #0B1226 0%, #16213F 55%, #1B2A4A 100%)',
      textClass: 'text-inkNight',
      mutedClass: 'text-mistNight',
      cardClass: 'glass-dark',
      isDark: true,
    }
  }
  switch (icon) {
    case 'sun':
      return {
        gradient: 'linear-gradient(180deg, #4FA8FF 0%, #8FCBFF 45%, #EAF6FF 100%)',
        textClass: 'text-inkDay',
        mutedClass: 'text-mistDay',
        cardClass: 'glass',
        isDark: false,
      }
    case 'storm':
      return {
        gradient: 'linear-gradient(180deg, #3A4358 0%, #57607A 55%, #7C879E 100%)',
        textClass: 'text-inkDay',
        mutedClass: 'text-mistDay',
        cardClass: 'glass',
        isDark: false,
      }
    case 'rain':
    case 'drizzle':
      return {
        gradient: 'linear-gradient(180deg, #5C7290 0%, #8496AF 55%, #C4D0DE 100%)',
        textClass: 'text-inkDay',
        mutedClass: 'text-mistDay',
        cardClass: 'glass',
        isDark: false,
      }
    case 'snow':
      return {
        gradient: 'linear-gradient(180deg, #A9BBD6 0%, #D3DEEC 55%, #F3F6FA 100%)',
        textClass: 'text-inkDay',
        mutedClass: 'text-mistDay',
        cardClass: 'glass',
        isDark: false,
      }
    case 'fog':
      return {
        gradient: 'linear-gradient(180deg, #97A3B5 0%, #BFC8D4 55%, #E4E8ED 100%)',
        textClass: 'text-inkDay',
        mutedClass: 'text-mistDay',
        cardClass: 'glass',
        isDark: false,
      }
    default:
      return {
        gradient: 'linear-gradient(180deg, #7FA9D6 0%, #A9CBE8 55%, #E4EFF9 100%)',
        textClass: 'text-inkDay',
        mutedClass: 'text-mistDay',
        cardClass: 'glass',
        isDark: false,
      }
  }
}

export function windDirectionLabel(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return dirs[Math.round(deg / 45) % 8]
}
