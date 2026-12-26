import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft, Pill, AlertTriangle, BookOpen, Zap, ShieldCheck,
  Building2, Loader2, AlertCircle, ChevronRight
} from 'lucide-react'
import { getMedicineDetails, extractInfo, getProductTypeBadge, formatDrugText } from '@/services/medicineApi'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import AiExplanation from '@/components/ai/AiExplanation'

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border p-7 space-y-4">
        <div className="flex gap-4">
          <Skeleton className="h-14 w-14 rounded-xl" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-4 w-40" />
            <div className="flex gap-2 pt-1">
              <Skeleton className="h-5 w-14 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </div>
      <Skeleton className="h-11 w-full rounded-xl" />
      <div className="space-y-3 p-6 bg-white rounded-2xl border">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  )
}

function InfoSection({ title, content, icon: Icon, emptyMsg = 'Information not available.' }) {
  const text = formatDrugText(content)
  return (
    <div>
      {Icon && (
        <div className="flex items-center gap-2.5 mb-3">
          <div className="h-6 w-6 rounded-md bg-teal-50 flex items-center justify-center">
            <Icon size={13} className="text-teal-600" />
          </div>
          <h3 className="font-semibold text-slate-800 text-[15px]">{title}</h3>
        </div>
      )}
      {text ? (
        <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 rounded-xl p-5 border border-slate-100 max-h-96 overflow-y-auto">
          {text}
        </div>
      ) : (
        <p className="text-sm text-slate-400 italic">{emptyMsg}</p>
      )}
    </div>
  )
}

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'uses', label: 'Uses' },
  { id: 'warnings', label: 'Warnings' },
  { id: 'dosage', label: 'Dosage' },
  { id: 'side-effects', label: 'Side Effects' },
  { id: 'interactions', label: 'Interactions' },
]

export default function MedicineDetails() {
  const { name } = useParams()
  const [results, setResults] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getMedicineDetails(name)
        setResults(data.results)
        setSelected(data.results[0] || null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [name])

  const info = selected ? extractInfo(selected) : null
  const typeBadge = info ? getProductTypeBadge(info.productType) : null
  const decodedName = decodeURIComponent(name)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Back bar */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/medicines"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-teal-600 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to search
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <DetailSkeleton />}

        {error && !loading && (
          <div className="text-center py-20">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50 mb-4">
              <AlertCircle size={28} className="text-red-400" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1.5">Could not load drug information</h3>
            <p className="text-slate-500 text-sm mb-5">{error}</p>
            <Link to="/medicines">
              <Button variant="outline">Back to Search</Button>
            </Link>
          </div>
        )}

        {!loading && !error && results.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
              <Pill size={28} className="text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1.5">No information found for "{decodedName}"</h3>
            <p className="text-slate-500 text-sm mb-5">Try searching with a different name or spelling.</p>
            <Link to={`/medicines?q=${encodeURIComponent(decodedName)}`}>
              <Button className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white border-0">
                Search Instead
              </Button>
            </Link>
          </div>
        )}

        {!loading && !error && results.length > 0 && info && (
          <div className="flex gap-6">
            {/* Sidebar */}
            {results.length > 1 && (
              <aside className="hidden lg:block w-60 shrink-0">
                <div className="bg-white rounded-2xl border border-slate-100 p-4 sticky top-24">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                    {results.length} Variants
                  </h3>
                  <div className="space-y-0.5">
                    {results.map((drug, i) => {
                      const di = extractInfo(drug)
                      const isActive = drug === selected
                      return (
                        <button
                          key={di.setId || i}
                          onClick={() => setSelected(drug)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center justify-between gap-2 ${
                            isActive
                              ? 'bg-teal-50 text-teal-700 font-semibold'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span className="truncate">{di.brandName}</span>
                          {isActive && <ChevronRight size={12} />}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </aside>
            )}

            {/* Main */}
            <div className="flex-1 min-w-0">
              {/* Drug header card */}
              <Card className="mb-6 rounded-2xl border-slate-100 shadow-sm">
                <CardContent className="p-7">
                  <div className="flex items-start gap-5">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shrink-0 shadow-lg shadow-teal-100">
                      <Pill size={24} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h1 className="text-2xl font-bold text-slate-900 leading-tight">{info.brandName}</h1>
                      {info.genericName !== info.brandName && (
                        <p className="text-slate-500 mt-1 text-sm">
                          Generic: <span className="font-semibold text-slate-700">{info.genericName}</span>
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 mt-3">
                        {typeBadge && <Badge variant={typeBadge.variant}>{typeBadge.label}</Badge>}
                        {info.route.map((r) => (
                          <Badge key={r} variant="outline" className="text-slate-600 border-slate-200">{r}</Badge>
                        ))}
                        {info.substanceNames.slice(0, 3).map((s) => (
                          <Badge key={s} variant="secondary">{s}</Badge>
                        ))}
                      </div>

                      {info.manufacturer && info.manufacturer !== 'Unknown' && (
                        <div className="flex items-center gap-1.5 mt-3 text-sm text-slate-400">
                          <Building2 size={12} />
                          <span>{info.manufacturer}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {info.boxedWarning && (
                    <div className="mt-5 flex gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
                      <AlertTriangle size={15} className="text-red-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-red-700 leading-relaxed line-clamp-3">{info.boxedWarning}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <AiExplanation key={decodedName} name={decodedName} className="mb-6" />

              {/* Tabs */}
              <Tabs defaultValue="overview">
                <TabsList className="w-full h-auto flex flex-wrap justify-start gap-1 bg-white border border-slate-100 rounded-2xl p-1.5 mb-4 shadow-sm">
                  {tabs.map((t) => (
                    <TabsTrigger
                      key={t.id}
                      value={t.id}
                      className="rounded-xl px-4 py-2 text-xs font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white data-[state=active]:shadow-sm transition-all"
                    >
                      {t.label}
                    </TabsTrigger>
                  ))}
                </TabsList>

                <TabsContent value="overview">
                  <Card className="rounded-2xl border-slate-100">
                    <CardContent className="p-7 space-y-6">
                      <InfoSection title={info.purpose ? "Purpose" : "Description"} content={info.purpose || info.description} icon={BookOpen} />
                      {info.clinicalPharmacology && (
                        <><Separator /><InfoSection title="Clinical Pharmacology" content={info.clinicalPharmacology} icon={Zap} /></>
                      )}
                      {info.mechanismOfAction && !info.clinicalPharmacology && (
                        <><Separator /><InfoSection title="Mechanism of Action" content={info.mechanismOfAction} icon={Zap} /></>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="uses">
                  <Card className="rounded-2xl border-slate-100">
                    <CardContent className="p-7">
                      <InfoSection title="Indications & Usage" content={info.indications} icon={BookOpen} emptyMsg="Indications not listed in this drug label." />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="warnings">
                  <Card className="rounded-2xl border-slate-100">
                    <CardContent className="p-7 space-y-6">
                      {info.boxedWarning && (
                        <div>
                          <div className="flex items-center gap-2.5 mb-3">
                            <div className="h-6 w-6 rounded-md bg-red-50 flex items-center justify-center">
                              <AlertTriangle size={13} className="text-red-500" />
                            </div>
                            <h3 className="font-semibold text-red-700 text-[15px]">Boxed Warning (Black Box)</h3>
                          </div>
                          <div className="text-sm text-red-700 leading-relaxed whitespace-pre-line bg-red-50 rounded-xl p-5 border border-red-200">
                            {formatDrugText(info.boxedWarning)}
                          </div>
                        </div>
                      )}
                      {info.boxedWarning && <Separator />}
                      <InfoSection title="Warnings & Precautions" content={info.warnings} icon={AlertTriangle} emptyMsg="No warnings listed." />
                      {info.keepOutOfReach && (
                        <><Separator /><InfoSection title="Keep Out of Reach of Children" content={info.keepOutOfReach} icon={ShieldCheck} /></>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="dosage">
                  <Card className="rounded-2xl border-slate-100">
                    <CardContent className="p-7 space-y-6">
                      <InfoSection title="Dosage & Administration" content={info.dosage} icon={ShieldCheck} emptyMsg="Dosage information not listed." />
                      {info.overdosage && (
                        <><Separator /><InfoSection title="Overdosage" content={info.overdosage} icon={AlertTriangle} /></>
                      )}
                      {info.storage && (
                        <><Separator /><InfoSection title="Storage & Handling" content={info.storage} icon={BookOpen} /></>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="side-effects">
                  <Card className="rounded-2xl border-slate-100">
                    <CardContent className="p-7">
                      <InfoSection title="Adverse Reactions / Side Effects" content={info.adverseReactions} icon={AlertTriangle} emptyMsg="Adverse reactions not listed." />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="interactions">
                  <Card className="rounded-2xl border-slate-100">
                    <CardContent className="p-7 space-y-6">
                      <InfoSection title="Drug Interactions" content={info.drugInteractions} icon={Zap} emptyMsg="Drug interactions not listed." />
                      {info.contraindications && (
                        <><Separator /><InfoSection title="Contraindications" content={info.contraindications} icon={AlertTriangle} /></>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Disclaimer */}
              <div className="mt-5 flex gap-3 bg-amber-50 border border-amber-100 rounded-2xl p-5">
                <AlertTriangle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-relaxed">
                  <strong>Medical Disclaimer:</strong> This information is sourced from official FDA drug labels and is for educational purposes only. Always consult a licensed healthcare professional before taking any medication.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
