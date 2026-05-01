import { Link } from 'react-router-dom'
import { Pill, Shield, Database, BookOpen, AlertTriangle, ExternalLink, Search, ChevronRight, Heart, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const features = [
  { icon: Search,   gradient: 'from-teal-500 to-emerald-600', title: 'Instant Drug Search',   desc: 'Search by brand name, generic name, or active ingredient.' },
  { icon: BookOpen, gradient: 'from-violet-500 to-purple-600', title: 'FDA Drug Labels',        desc: 'Full label content: indications, warnings, dosage, interactions.' },
  { icon: Shield,   gradient: 'from-rose-500 to-red-600',      title: 'Safety Information',     desc: 'Boxed warnings, precautions, and contraindications.' },
  { icon: Database, gradient: 'from-amber-500 to-orange-500',  title: 'Comprehensive Data',     desc: 'Access 50,000+ drug labels from the FDA OpenData API.' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#030d18] text-white py-20">
        <div className="pointer-events-none absolute -top-24 right-[10%] h-96 w-96 rounded-full bg-teal-500/10 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-[5%] h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 mb-6 shadow-xl shadow-teal-900/30">
            <Pill size={28} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">About MediGuide</h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            A free, open drug information platform powered by official FDA data — helping people make informed healthcare decisions.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        {/* Mission */}
        <Card className="rounded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-sm">
                <Heart size={17} className="text-white" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              MediGuide is dedicated to making drug information accessible to everyone. We believe that informed individuals
              make better healthcare decisions. By surfacing official FDA drug label data in a clean, searchable interface,
              we help patients, caregivers, and healthcare students quickly find the information they need.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <Sparkles size={16} className="text-teal-600" />
            <h2 className="text-xl font-bold text-slate-900">What MediGuide Offers</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <Card key={f.title} className="rounded-2xl border-slate-100 hover:shadow-md transition-shadow">
                <CardContent className="p-5 flex gap-4">
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center shrink-0 shadow-sm`}>
                    <f.icon size={17} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1 text-[15px]">{f.title}</h3>
                    <p className="text-sm text-slate-500">{f.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Data source */}
        <Card className="rounded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-sm">
                <Database size={17} className="text-white" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Data Source</h2>
            </div>
            <p className="text-slate-600 leading-relaxed mb-5">
              All drug information on MediGuide comes directly from the{' '}
              <strong className="text-slate-800">FDA OpenData Drug Label API</strong> (openFDA), a publicly available service operated by the
              U.S. Food and Drug Administration. This data includes official drug labels covering indications, contraindications, warnings, dosage, adverse reactions, and more.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://open.fda.gov/apis/drug/label/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-teal-600 hover:text-teal-700 text-sm font-semibold border border-teal-200 rounded-xl px-4 py-2 hover:bg-teal-50 transition-colors"
              >
                FDA OpenData API <ExternalLink size={12} />
              </a>
              <a
                href="https://www.fda.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-800 text-sm font-semibold border border-slate-200 rounded-xl px-4 py-2 hover:bg-slate-50 transition-colors"
              >
                FDA Official Site <ExternalLink size={12} />
              </a>
            </div>
          </CardContent>
        </Card>

        {/* How to use */}
        <Card className="rounded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">How to Use MediGuide</h2>
            <ol className="space-y-4">
              {[
                'Go to the search page or use the search bar on the home page.',
                'Type the brand name, generic name, or active ingredient of the drug.',
                'Browse the list of matching results from the FDA database.',
                'Click a drug to see its full label: uses, warnings, dosage, side effects, and more.',
                'Always discuss findings with a qualified healthcare professional.',
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white text-xs font-bold shrink-0 mt-0.5 shadow-sm shadow-teal-100">
                    {i + 1}
                  </span>
                  <span className="text-slate-600 text-sm leading-relaxed pt-1">{text}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <div className="flex gap-4 bg-amber-50 border border-amber-100 rounded-2xl p-6">
          <div className="h-9 w-9 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <AlertTriangle size={17} className="text-amber-600" />
          </div>
          <div>
            <h3 className="font-semibold text-amber-800 mb-2.5">Important Medical Disclaimer</h3>
            <ul className="space-y-1.5 text-sm text-amber-700">
              {[
                'MediGuide provides drug label information for educational purposes only.',
                'It is not a substitute for professional medical advice, diagnosis, or treatment.',
                'Always consult a licensed healthcare provider before taking or changing any medication.',
                'Do not use this application for self-diagnosis or self-treatment.',
                'In a medical emergency, call local emergency services immediately.',
                'Report adverse reactions to your doctor or pharmacist.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ChevronRight size={13} className="mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-4">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Ready to search?</h2>
          <p className="text-slate-500 text-sm mb-6">Look up any drug or medicine in our FDA-powered database.</p>
          <Link to="/medicines">
            <Button className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white border-0 px-9 py-2.5 shadow-lg shadow-teal-100 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              <Search size={15} className="mr-2" />
              Search Drugs
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
