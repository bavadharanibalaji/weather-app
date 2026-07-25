import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, X } from 'lucide-react'
import { searchCities } from '../api/weather'

export default function SearchBar({ onSelectCity, textClass, mutedClass, cardClass }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!query || query.trim().length < 2) {
      setResults([])
      setOpen(false)
      return
    }
    setLoading(true)
    debounceRef.current = setTimeout(async () => {
      const cities = await searchCities(query)
      setResults(cities)
      setOpen(true)
      setLoading(false)
    }, 350)
    return () => clearTimeout(debounceRef.current)
  }, [query])

  useEffect(() => {
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSelect(city) {
    onSelectCity(city)
    setQuery('')
    setResults([])
    setOpen(false)
  }

  return (
    <div ref={wrapRef} className="relative w-full max-w-md">
      <div
        className={`flex items-center gap-2 rounded-full px-4 py-2.5 ${cardClass} shadow-sm`}
      >
        <Search className={`h-4 w-4 shrink-0 ${mutedClass}`} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          type="text"
          placeholder="Search city..."
          className={`w-full bg-transparent font-body text-sm ${textClass} placeholder:opacity-60 focus:outline-none`}
        />
        {query && (
          <button onClick={() => setQuery('')} aria-label="Clear search">
            <X className={`h-4 w-4 ${mutedClass}`} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-20 mt-2 w-full overflow-hidden rounded-2xl ${cardClass} shadow-lg`}
          >
            {loading ? (
              <li className={`px-4 py-3 font-body text-sm ${mutedClass}`}>Searching...</li>
            ) : results.length === 0 ? (
              <li className={`px-4 py-3 font-body text-sm ${mutedClass}`}>No matches</li>
            ) : (
              results.map((city) => (
                <li key={city.id}>
                  <button
                    onClick={() => handleSelect(city)}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-left transition hover:bg-white/20"
                  >
                    <MapPin className={`h-3.5 w-3.5 shrink-0 ${mutedClass}`} />
                    <span className={`font-body text-sm ${textClass}`}>
                      {city.name}
                      {city.admin1 ? `, ${city.admin1}` : ''}
                      <span className={`ml-1 font-mono text-xs ${mutedClass}`}>
                        {city.country}
                      </span>
                    </span>
                  </button>
                </li>
              ))
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
