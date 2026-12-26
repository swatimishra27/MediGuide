import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send, Loader2 } from 'lucide-react'
import { streamChat } from '@/services/chatApi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import RichText from './RichText'

const GREETING = 'Hi! Tell me a medicine name, or what you need it for, and I can help you find information.'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    const ask = (event) => {
      setInput(event.detail)
      setOpen(true)
    }
    window.addEventListener('mediguide:ask', ask)
    return () => window.removeEventListener('mediguide:ask', ask)
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, open])

  const send = async (event) => {
    event.preventDefault()
    const question = input.trim()
    if (!question || busy) return

    const history = [...messages.filter((m) => !m.failed), { role: 'user', content: question }]
    const show = (content, failed = false) =>
      setMessages([...history, { role: 'assistant', content, failed }])

    setInput('')
    setBusy(true)
    show('')
    try {
      await streamChat({ mode: 'chat', messages: history }, show)
    } catch (err) {
      show(err.message, true)
    } finally {
      setBusy(false)
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open medicine assistant"
        className="fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-teal-600 to-emerald-600 text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
      >
        <MessageCircle size={24} />
      </button>
    )
  }

  // On small screens the chat covers the page, so close it when a link is followed.
  const closeOnMobile = () => {
    if (window.innerWidth < 640) setOpen(false)
  }

  return (
    <div className="fixed inset-x-3 bottom-3 top-20 z-50 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-96 sm:h-[32rem] sm:max-h-[calc(100vh-6rem)] flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white">
        <div>
          <p className="font-semibold text-sm">MediGuide Assistant</p>
          <p className="text-[11px] opacity-90">AI help, not medical advice</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm" aria-live="polite">
        <div className="mr-8 rounded-2xl bg-slate-100 px-3.5 py-2.5 text-slate-700">{GREETING}</div>
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === 'user'
                ? 'ml-8 rounded-2xl bg-teal-600 px-3.5 py-2.5 text-white whitespace-pre-wrap break-words'
                : `mr-8 rounded-2xl bg-slate-100 px-3.5 py-2.5 ${m.failed ? 'text-red-600' : 'text-slate-700'}`
            }
          >
            {m.role === 'user' ? m.content : m.content
              ? <RichText text={m.content} onNavigate={closeOnMobile} />
              : <Loader2 size={15} className="animate-spin text-teal-600" />}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={send} className="border-t border-slate-100 p-3">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a medicine…"
            maxLength={2000}
            autoFocus
          />
          <Button type="submit" disabled={busy || !input.trim()} className="bg-teal-600 hover:bg-teal-700 text-white shrink-0">
            <Send size={15} />
            <span className="sr-only">Send</span>
          </Button>
        </div>
        <p className="mt-1.5 text-[10px] text-slate-400">
          Messages are sent to an AI service. Don't share personal details.
        </p>
      </form>
    </div>
  )
}
