import { useEffect, useState } from 'react'
import { Sparkles, Loader2, MessageCircle } from 'lucide-react'
import { streamChat } from '@/services/chatApi'
import RichText from './RichText'

const cache = new Map() // avoids paying twice for the same medicine in one visit

// Render with key={name} so state resets when the medicine changes.
export default function AiExplanation({ name, className = '' }) {
  const cacheKey = name.trim().toLowerCase()
  const [text, setText] = useState(() => cache.get(cacheKey) || '')
  const [error, setError] = useState('')

  useEffect(() => {
    if (cache.has(cacheKey)) return
    const controller = new AbortController()
    streamChat({ mode: 'explain', name }, setText, controller.signal)
      .then((full) => cache.set(cacheKey, full))
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message)
      })
    return () => controller.abort()
  }, [name, cacheKey])

  const askMore = () => {
    window.dispatchEvent(new CustomEvent('mediguide:ask', { detail: `I have a question about ${name}: ` }))
  }

  return (
    <section className={`rounded-2xl border border-teal-100 bg-teal-50/60 p-5 ${className}`}>
      <h2 className="flex items-center gap-2 font-semibold text-slate-800 text-[15px] mb-2">
        <Sparkles size={15} className="text-teal-600" />
        Simple explanation (AI)
      </h2>
      <div className="text-sm text-slate-700 leading-relaxed">
        {text && <RichText text={text} />}
        {!text && !error && (
          <p className="flex items-center gap-2 text-slate-500">
            <Loader2 size={14} className="animate-spin" /> Writing an explanation…
          </p>
        )}
        {error && <p className="text-red-600">{error}</p>}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">AI can make mistakes. Check with a doctor or pharmacist.</p>
        <button
          type="button"
          onClick={askMore}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:underline"
        >
          <MessageCircle size={13} /> Ask a question
        </button>
      </div>
    </section>
  )
}
