import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, AlertCircle, Frown, Loader2 } from 'lucide-react'
import { searchMedicines } from '@/services/medicineApi'
import MedicineCard from '@/components/MedicineCard'
import SearchBar from '@/components/SearchBar'
import AiExplanation from '@/components/ai/AiExplanation'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'

const PAGE_SIZE = 20

function CardSkeleton() {
  return (
    <div className="rounded-xl border bg-white p-5 space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-8 rounded-lg" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-5 w-14 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
    </div>
  )
}

export default function MedicineList() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const [results, setResults] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(0)
  const [loadingMore, setLoadingMore] = useState(false)

  const fetchResults = useCallback(async (q, skip = 0, append = false) => {
    if (!q) return
    try {
      append ? setLoadingMore(true) : setLoading(true)
      setError(null)
      const data = await searchMedicines(q, PAGE_SIZE, skip)
      setResults((prev) => (append ? [...prev, ...data.results] : data.results))
      setTotal(data.total)
    } catch (err) {
      setError(err.message || 'Search failed. Please try again.')
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }, [])

  useEffect(() => {
    setPage(0)
    setResults([])
    fetchResults(query, 0, false)
  }, [query, fetchResults])

  const loadMore = () => {
    const next = page + 1
    setPage(next)
    fetchResults(query, next * PAGE_SIZE, true)
  }

  const hasMore = results.length < total && results.length > 0

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <h1 className="text-2xl font-bold text-slate-900 mb-5 tracking-tight">
            {query ? (
              <>Results for <span className="text-teal-600">"{query}"</span></>
            ) : 'Browse Medicines'}
          </h1>
          <SearchBar initialValue={query} className="max-w-2xl" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {query && <AiExplanation key={query} name={query} className="mb-6" />}

        {/* Result count */}
        {!loading && !error && query && total > 0 && (
          <p className="text-sm text-slate-500 mb-5">
            Showing <span className="font-medium text-slate-700">{results.length}</span> of{' '}
            <span className="font-medium text-slate-700">{total.toLocaleString()}</span> results
          </p>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="text-center py-20">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 mb-4">
              <AlertCircle size={28} className="text-red-400" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1.5">Search Error</h3>
            <p className="text-slate-500 text-sm mb-5 max-w-sm mx-auto">{error}</p>
            <Button variant="outline" onClick={() => fetchResults(query, 0, false)}>Try Again</Button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && query && results.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
              <Frown size={28} className="text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1.5">No medicines found</h3>
            <p className="text-slate-500 text-sm">Try a different spelling or a generic ingredient name.</p>
          </div>
        )}

        {/* No query */}
        {!loading && !error && !query && (
          <div className="text-center py-20">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 mb-5">
              <Search size={32} className="text-teal-400" />
            </div>
            <h3 className="font-semibold text-slate-700 mb-2 text-xl">Start your search</h3>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">
              Type a drug name above to search through thousands of FDA-approved drug labels.
            </p>
          </div>
        )}

        {/* Results grid */}
        {!loading && results.length > 0 && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {results.map((drug, i) => (
                <MedicineCard key={`${drug.set_id || drug.id}-${i}`} drug={drug} />
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-10">
                <Button
                  variant="outline"
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="min-w-[180px] border-teal-200 text-teal-700 hover:bg-teal-50"
                >
                  {loadingMore ? (
                    <><Loader2 size={14} className="animate-spin mr-2" />Loading…</>
                  ) : (
                    `Load More (${total - results.length} remaining)`
                  )}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
