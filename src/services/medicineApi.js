const FDA_BASE = 'https://api.fda.gov/drug/label.json'

export async function searchMedicines(query, limit = 20, skip = 0) {
  if (!query?.trim()) return { results: [], total: 0 }

  const q = query.trim()
  const encoded = encodeURIComponent(q)

  // Try exact brand/generic name match first
  const exactUrl = `${FDA_BASE}?search=(openfda.brand_name:"${encoded}"+OR+openfda.generic_name:"${encoded}")&limit=${limit}&skip=${skip}`
  let res = await fetch(exactUrl).catch(() => null)

  // Fallback to full-text search
  if (!res || !res.ok) {
    const fallbackUrl = `${FDA_BASE}?search=${encoded}&limit=${limit}&skip=${skip}`
    res = await fetch(fallbackUrl).catch(() => null)
  }

  if (!res || !res.ok) {
    if (res?.status === 404) return { results: [], total: 0 }
    throw new Error('Search request failed. Please try again.')
  }

  const data = await res.json()
  return {
    results: data.results || [],
    total: data.meta?.results?.total || 0,
  }
}

export async function getMedicineDetails(name) {
  if (!name?.trim()) return null

  const decoded = decodeURIComponent(name).trim()
  const encoded = encodeURIComponent(decoded)

  let res = await fetch(`${FDA_BASE}?search=openfda.brand_name:"${encoded}"&limit=10`).catch(() => null)

  if (!res || !res.ok) {
    res = await fetch(`${FDA_BASE}?search=openfda.generic_name:"${encoded}"&limit=10`).catch(() => null)
  }

  if (!res || !res.ok) {
    if (res?.status === 404) return { results: [], total: 0 }
    throw new Error('Could not find drug information.')
  }

  const data = await res.json()
  return {
    results: data.results || [],
    total: data.meta?.results?.total || 0,
  }
}

export function extractInfo(drug) {
  if (!drug) return null
  const o = drug.openfda || {}

  return {
    setId: drug.set_id || drug.id,
    brandName: o.brand_name?.[0] || 'Unknown',
    allBrandNames: o.brand_name || [],
    genericName: o.generic_name?.[0] || 'Unknown',
    manufacturer: o.manufacturer_name?.[0] || 'Unknown',
    productType: o.product_type?.[0] || '',
    route: o.route || [],
    substanceNames: o.substance_name || [],
    rxcui: o.rxcui || [],
    purpose: drug.purpose?.[0] || '',
    indications: drug.indications_and_usage?.[0] || '',
    warnings: drug.warnings?.[0] || '',
    warningsAndPrecautions: drug.warnings_and_cautions?.[0] || drug.boxed_warning?.[0] || '',
    boxedWarning: drug.boxed_warning?.[0] || '',
    dosage: drug.dosage_and_administration?.[0] || '',
    adverseReactions: drug.adverse_reactions?.[0] || '',
    drugInteractions: drug.drug_interactions?.[0] || '',
    contraindications: drug.contraindications?.[0] || '',
    description: drug.description?.[0] || '',
    storage: drug.storage_and_handling?.[0] || '',
    overdosage: drug.overdosage?.[0] || '',
    clinicalPharmacology: drug.clinical_pharmacology?.[0] || '',
    mechanismOfAction: drug.mechanism_of_action?.[0] || '',
    keepOutOfReach: drug.keep_out_of_reach_of_children?.[0] || '',
  }
}

export function getProductTypeBadge(productType) {
  const pt = productType?.toUpperCase() || ''
  if (pt.includes('OTC') || pt.includes('OVER-THE-COUNTER')) return { label: 'OTC', variant: 'success' }
  if (pt.includes('PRESCRIPTION')) return { label: 'Rx', variant: 'info' }
  if (pt.includes('VACCINE')) return { label: 'Vaccine', variant: 'purple' }
  if (pt.includes('BIOLOGIC')) return { label: 'Biologic', variant: 'warning' }
  return { label: productType || 'Drug', variant: 'secondary' }
}

export function formatDrugText(text) {
  if (!text) return ''
  return text
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
