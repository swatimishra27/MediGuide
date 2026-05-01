import { useNavigate } from 'react-router-dom'
import {
  Search, ShieldCheck, Zap, BookOpen, AlertTriangle,
  ArrowRight, Database, Sparkles, Pill, ChevronRight,
} from 'lucide-react'
import SearchBar from '../components/SearchBar'
import { Card, CardContent } from '../components/ui/card'

const features = [
  {
    icon: BookOpen,
    title: 'Drug Uses & Indications',
    desc: 'Understand what conditions a medication treats and when it is prescribed.',
    gradient: 'from-teal-500 to-emerald-600',
    shadow: 'shadow-teal-100',
  },
  {
    icon: AlertTriangle,
    title: 'Warnings & Safety',
    desc: 'Access boxed warnings, precautions, and safety information for every drug.',
    gradient: 'from-rose-500 to-red-600',
    shadow: 'shadow-rose-100',
  },
  {
    icon: Zap,
    title: 'Drug Interactions',
    desc: 'Check known interactions between medications to stay informed.',
    gradient: 'from-violet-500 to-purple-600',
    shadow: 'shadow-violet-100',
  },
  {
    icon: ShieldCheck,
    title: 'Dosage & Administration',
    desc: 'Clear dosage guidelines and administration instructions from FDA labels.',
    gradient: 'from-amber-500 to-orange-500',
    shadow: 'shadow-amber-100',
  },
]

const steps = [
  { num: '01', title: 'Search', desc: 'Type any drug brand name, generic name, or active ingredient.' },
  { num: '02', title: 'Browse Results', desc: 'View a list of matching drugs from the FDA database.' },
  { num: '03', title: 'Explore Details', desc: 'Dive into uses, warnings, dosage, side effects, and more.' },
]

const stats = [
  { value: '50K+',    label: 'Drug Labels',     icon: Database   },
  { value: 'FDA',     label: 'Approved Data',   icon: ShieldCheck },
  { value: '100%',    label: 'Free Access',     icon: Sparkles   },
  { value: 'Live',    label: 'Real-time Search',icon: Zap        },
]

const previewRows = [
  { Icon: BookOpen,      gradient: 'from-teal-500 to-emerald-500',   label: 'Uses',    value: 'Pain relief, fever reduction, anti-inflammatory' },
  { Icon: AlertTriangle, gradient: 'from-amber-500 to-orange-500',   label: 'Warning', value: 'Not for children under 12. Avoid if pregnant.' },
  { Icon: ShieldCheck,   gradient: 'from-violet-500 to-purple-500',  label: 'Dosage',  value: '325–650 mg every 4–6 hours as needed' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <main>
      {/* ══════════════════════════════════════
          HERO  —  split layout
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#020b14] text-white">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute -top-52 right-[-8%]  h-[700px] w-[700px] rounded-full bg-teal-500/10  blur-[160px]" />
        <div className="pointer-events-none absolute -bottom-52 left-[-8%] h-[600px] w-[600px] rounded-full bg-emerald-500/8 blur-[140px]" />
        <div className="pointer-events-none absolute top-1/3 left-[35%]   h-[400px] w-[400px] rounded-full bg-cyan-500/5   blur-[120px]" />

        {/* Subtle dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-[1fr_430px] gap-12 xl:gap-20 items-center">

            {/* ── LEFT: headline + search ── */}
            <div className="text-center lg:text-left">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 mb-6 rounded-full border border-teal-500/25 bg-teal-500/10 px-4 py-1.5 text-xs font-semibold text-teal-300 tracking-wide">
                <ShieldCheck size={12} />
                FDA-Approved Drug Labels
              </div>

              <h1 className="text-[52px] sm:text-6xl lg:text-[66px] xl:text-7xl font-extrabold tracking-tight leading-[1.06] mb-6">
                Know Your
                <span className="block bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                  Medicine.
                </span>
                <span className="text-white/80 text-4xl sm:text-5xl lg:text-[52px] xl:text-6xl font-bold">
                  Stay Safe.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-400 mb-9 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Search 50,000+ FDA drug labels in seconds — indications, warnings, dosage, interactions, and side effects all in one place.
              </p>

              <SearchBar
                size="lg"
                className="max-w-lg mx-auto lg:mx-0"
                placeholder="Search any drug, e.g. Aspirin, Metformin…"
              />

              {/* Quick pills */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="text-slate-600 text-xs">Try:</span>
                {['Aspirin', 'Ibuprofen', 'Metformin', 'Amoxicillin', 'Lisinopril'].map((drug) => (
                  <button
                    key={drug}
                    onClick={() => navigate(`/medicines?q=${encodeURIComponent(drug)}`)}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400 transition-all hover:border-teal-400/40 hover:bg-teal-500/15 hover:text-teal-200"
                  >
                    {drug}
                  </button>
                ))}
              </div>

              {/* Trust row */}
              <div className="mt-10 hidden lg:flex items-center gap-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <ShieldCheck size={15} className="text-teal-500" />
                  No sign-up required
                </div>
                <div className="w-px h-4 bg-white/10" />
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Database size={15} className="text-teal-500" />
                  Live FDA data
                </div>
                <div className="w-px h-4 bg-white/10" />
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Sparkles size={15} className="text-teal-500" />
                  Completely free
                </div>
              </div>
            </div>

            {/* ── RIGHT: floating drug card (desktop only) ── */}
            <div className="hidden lg:block relative select-none">
              {/* Outer glow ring */}
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-teal-500/10 via-emerald-500/5 to-transparent blur-2xl" />

              {/* Floating "search results" mini-card — top-left */}
              <div className="absolute -top-7 -left-10 z-20 w-52 rounded-2xl border border-white/10 bg-[#0c1d2b]/90 backdrop-blur-xl p-3.5 shadow-2xl">
                <div className="flex items-center gap-1.5 mb-3">
                  <Search size={11} className="text-teal-400" />
                  <span className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase">Search Results</span>
                </div>
                {[
                  { name: 'ADVIL',      badge: 'OTC', color: 'bg-emerald-500/20 text-emerald-300' },
                  { name: 'MOTRIN IB',  badge: 'OTC', color: 'bg-emerald-500/20 text-emerald-300' },
                  { name: 'IBUPROFEN', badge: 'Rx',  color: 'bg-sky-500/20 text-sky-300'     },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
                    <span className="text-[11px] font-semibold text-white/80">{item.name}</span>
                    <span className={`text-[9px] rounded-full px-1.5 py-0.5 font-bold ${item.color}`}>{item.badge}</span>
                  </div>
                ))}
                <p className="mt-2 text-center text-[10px] text-slate-600">+16 more results</p>
              </div>

              {/* Main drug info card */}
              <div className="relative z-10 rounded-3xl border border-white/10 bg-[#0a1829]/80 backdrop-blur-xl p-6 shadow-2xl shadow-black/60">
                {/* Card header */}
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/8">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shrink-0 shadow-lg shadow-teal-900/50">
                    <Pill size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-[15px]">ASPIRIN</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/25 rounded-full px-2 py-0.5 font-bold">OTC</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Acetylsalicylic Acid · Bayer AG</div>
                  </div>
                </div>

                {/* Info rows */}
                <div className="space-y-3.5">
                  {previewRows.map(({ Icon, gradient, label, value }) => (
                    <div key={label} className="flex gap-3">
                      <div className={`h-6 w-6 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 mt-0.5 shadow-sm`}>
                        <Icon size={11} className="text-white" />
                      </div>
                      <div>
                        <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">{label}</div>
                        <div className="text-[11px] text-slate-300 leading-relaxed">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Card footer */}
                <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {['ORAL', 'TABLET'].map((tag) => (
                      <span key={tag} className="text-[9px] bg-white/6 text-slate-500 border border-white/8 rounded-full px-2 py-0.5 font-medium">{tag}</span>
                    ))}
                  </div>
                  <span className="text-[11px] text-teal-400 flex items-center gap-1 font-semibold">
                    Full details <ChevronRight size={11} />
                  </span>
                </div>
              </div>

              {/* Floating FDA badge — bottom-right */}
              <div className="absolute -bottom-5 -right-6 z-20 rounded-2xl border border-white/10 bg-[#0c1d2b]/90 backdrop-blur-xl px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-sm">
                    <ShieldCheck size={15} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">FDA Verified</div>
                    <div className="text-[10px] text-slate-500">50,000+ Labels</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS — white break after dark hero
      ══════════════════════════════════════ */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100">
            {stats.map((s) => (
              <div key={s.label} className="py-8 text-center">
                <s.icon size={20} className="mx-auto mb-2 text-teal-500" />
                <div className="text-2xl font-bold text-slate-900">{s.value}</div>
                <div className="text-slate-400 text-xs mt-1 uppercase tracking-wider font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FEATURES
      ══════════════════════════════════════ */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-100 px-3.5 py-1.5 text-xs font-semibold text-teal-700 mb-4">
              <Sparkles size={11} /> What You Get
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Everything You Need to Know
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              MediGuide pulls directly from official FDA drug labels to give you accurate, comprehensive information.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Card
                key={f.title}
                className="border border-slate-100 bg-white hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <CardContent className="pt-7 pb-6 px-6">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${f.gradient} text-white mb-5 shadow-lg ${f.shadow} group-hover:scale-110 transition-transform`}>
                    <f.icon size={22} />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2 text-[15px]">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">How It Works</h2>
            <p className="mt-3 text-slate-500">Three simple steps to find drug information</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((step, i) => (
              <div key={step.num} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-9 left-[62%] w-[76%] border-t-2 border-dashed border-teal-200/60" />
                )}
                <div className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white text-xl font-bold shadow-xl shadow-teal-100 mb-5 relative z-10">
                  {step.num}
                </div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <button
              onClick={() => navigate('/medicines')}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-semibold px-9 py-3.5 rounded-xl transition-all shadow-lg shadow-teal-200 hover:shadow-xl hover:-translate-y-0.5"
            >
              Start Searching <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          POPULAR MEDICINES
      ══════════════════════════════════════ */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Popular Medicines</h2>
            <p className="mt-3 text-slate-500">Quickly look up commonly searched drugs</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['Aspirin', 'Ibuprofen', 'Metformin', 'Lisinopril', 'Amoxicillin', 'Omeprazole', 'Atorvastatin', 'Amlodipine'].map((drug) => (
              <button
                key={drug}
                onClick={() => navigate(`/medicine/${encodeURIComponent(drug)}`)}
                className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-teal-200 hover:shadow-md hover:shadow-teal-50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-teal-50/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="text-sm font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">{drug}</div>
                  <div className="text-xs text-slate-400 mt-0.5">View details</div>
                </div>
                <ArrowRight size={14} className="relative text-slate-300 group-hover:text-teal-500 group-hover:translate-x-0.5 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BOTTOM CTA BAND
      ══════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Ready to look up a drug?</h2>
          <p className="text-teal-100 mb-7 text-base">
            Search our FDA-powered database of 50,000+ drug labels — completely free.
          </p>
          <button
            onClick={() => navigate('/medicines')}
            className="inline-flex items-center gap-2 bg-white text-teal-700 font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            <Search size={16} /> Search Now
          </button>
        </div>
      </section>
    </main>
  )
}
