import { Link } from 'react-router-dom'
import { Pill, Heart, ExternalLink } from 'lucide-react'
import { Separator } from '../ui/separator'

export default function Footer() {
  return (
    <footer className="bg-[#030d18] text-slate-400 mt-auto border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm">
                <Pill size={17} />
              </div>
              <span className="text-white font-bold text-lg">MediGuide</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500">
              Comprehensive drug information powered by the FDA OpenData API. Search thousands of drug labels instantly.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-slate-300 font-semibold mb-4 text-xs uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Browse Medicines', to: '/medicines' },
                { label: 'About', to: '/about' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-teal-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Drugs */}
          <div>
            <h4 className="text-slate-300 font-semibold mb-4 text-xs uppercase tracking-widest">Popular Drugs</h4>
            <ul className="space-y-2.5 text-sm">
              {['Aspirin', 'Ibuprofen', 'Metformin', 'Lisinopril', 'Amoxicillin', 'Omeprazole'].map((drug) => (
                <li key={drug}>
                  <Link
                    to={`/medicine/${encodeURIComponent(drug)}`}
                    className="hover:text-teal-400 transition-colors"
                  >
                    {drug}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Data Sources */}
          <div>
            <h4 className="text-slate-300 font-semibold mb-4 text-xs uppercase tracking-widest">Data Sources</h4>
            <ul className="space-y-2.5 text-sm mb-5">
              <li>
                <a
                  href="https://open.fda.gov/apis/drug/label/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-400 transition-colors flex items-center gap-1.5"
                >
                  FDA OpenData API <ExternalLink size={11} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.nlm.nih.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-400 transition-colors flex items-center gap-1.5"
                >
                  NLM / NIH <ExternalLink size={11} />
                </a>
              </li>
            </ul>
            <div className="p-3 bg-white/5 rounded-lg text-xs leading-relaxed border border-white/5">
              <strong className="text-slate-400">Disclaimer:</strong> For informational use only. Always consult a licensed healthcare professional.
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/5" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-slate-600">
          <p>© {new Date().getFullYear()} MediGuide. Data sourced from FDA OpenData.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={12} className="text-rose-500 fill-rose-500" /> for better health awareness
          </p>
        </div>
      </div>
    </footer>
  )
}
