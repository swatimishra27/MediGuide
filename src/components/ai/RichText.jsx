import { Link } from 'react-router-dom'

// Renders **bold** and links to medicine pages; everything else stays plain text.
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\(\/medicine\/[^)\s]+\))/g

function render(text, onNavigate) {
  return text.split(TOKEN).map((part, i) => {
    if (i % 2 === 0) return part
    if (part.startsWith('**')) return <strong key={i}>{render(part.slice(2, -2), onNavigate)}</strong>
    const [, label, to] = part.match(/^\[(.+)\]\((.+)\)$/)
    return (
      <Link key={i} to={to} onClick={onNavigate} className="text-teal-700 underline font-medium">
        {label}
      </Link>
    )
  })
}

export default function RichText({ text, onNavigate }) {
  return <div className="whitespace-pre-wrap break-words">{render(text, onNavigate)}</div>
}
