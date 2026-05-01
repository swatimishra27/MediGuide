import { Link } from 'react-router-dom'
import { Pill, ChevronRight, Building2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { extractInfo, getProductTypeBadge } from '@/services/medicineApi'

export default function MedicineCard({ drug }) {
  const info = extractInfo(drug)
  if (!info) return null

  const typeBadge = getProductTypeBadge(info.productType)
  const purpose = info.purpose || info.indications
  const displayPurpose = purpose?.replace(/\n/g, ' ').slice(0, 120) + (purpose?.length > 120 ? '…' : '')

  return (
    <Link to={`/medicine/${encodeURIComponent(info.brandName)}`} className="block group">
      <Card className="h-full transition-all duration-200 hover:shadow-lg hover:shadow-teal-50 hover:border-teal-200 group-hover:-translate-y-0.5">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-sm">
                  <Pill size={14} className="text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900 truncate text-sm leading-tight group-hover:text-teal-700 transition-colors">
                    {info.brandName}
                  </h3>
                  {info.genericName !== info.brandName && (
                    <p className="text-xs text-slate-500 truncate">Generic: {info.genericName}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2.5">
                <Badge variant={typeBadge.variant}>{typeBadge.label}</Badge>
                {info.route.slice(0, 2).map((r) => (
                  <Badge key={r} variant="outline" className="text-slate-600 border-slate-200">
                    {r}
                  </Badge>
                ))}
              </div>

              {displayPurpose && (
                <p className="mt-2.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {displayPurpose}
                </p>
              )}

              {info.manufacturer && info.manufacturer !== 'Unknown' && (
                <div className="flex items-center gap-1 mt-2.5 text-xs text-slate-400">
                  <Building2 size={11} />
                  <span className="truncate">{info.manufacturer}</span>
                </div>
              )}
            </div>

            <ChevronRight size={15} className="text-slate-300 group-hover:text-teal-500 transition-colors mt-1 shrink-0" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
