import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { cn } from '../lib/utils'

export default function SearchBar({ initialValue = '', size = 'default', placeholder, className }) {
  const [query, setQuery] = useState(initialValue)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/medicines?q=${encodeURIComponent(q)}`)
  }

  const isLarge = size === 'lg'

  return (
    <form onSubmit={handleSubmit} className={cn("flex gap-2", className)}>
      <div className="relative flex-1">
        <Search
          size={isLarge ? 18 : 15}
          className={cn(
            "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none",
            isLarge && "left-4"
          )}
        />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder || "Search for a medicine or drug..."}
          className={cn(
            "pl-9 bg-white",
            isLarge && "h-14 pl-12 text-base rounded-xl shadow-xl border-slate-200 focus-visible:ring-teal-500 focus-visible:border-teal-400"
          )}
          autoComplete="off"
        />
      </div>
      <Button
        type="submit"
        className={cn(
          "bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white border-0 shrink-0",
          isLarge && "h-14 px-8 text-base rounded-xl shadow-xl"
        )}
      >
        {isLarge ? 'Search' : <Search size={15} />}
        {!isLarge && <span className="sr-only">Search</span>}
      </Button>
    </form>
  )
}
