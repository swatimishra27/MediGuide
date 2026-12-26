// Server-side openFDA lookups used to ground the assistant's answers.
const FDA_BASE = 'https://api.fda.gov/drug/label.json'

const clean = (text) => String(text ?? '').replace(/["\\]/g, ' ').trim().slice(0, 100)
const clip = (field, max) => field?.[0]?.replace(/\s+/g, ' ').slice(0, max)

async function query(search, limit) {
  const res = await fetch(`${FDA_BASE}?search=${search}&limit=${limit}`, {
    signal: AbortSignal.timeout(8000),
  })
  if (res.status === 404) return [] // openFDA answers 404 when nothing matches
  if (!res.ok) throw new Error(`openFDA request failed (${res.status})`)
  return (await res.json()).results ?? []
}

const byName = (name) => {
  const q = encodeURIComponent(`"${name}"`)
  return `openfda.brand_name:${q}+openfda.generic_name:${q}`
}

export const pageLink = (brand) =>
  `/medicine/${encodeURIComponent(brand).replace(/\(/g, '%28').replace(/\)/g, '%29')}`

export async function searchDrugs({ query: term, by }) {
  const q = clean(term)
  if (!q) return 'Empty search term.'
  const search = by === 'use' ? `indications_and_usage:${encodeURIComponent(`"${q}"`)}` : byName(q)
  const results = await query(search, 15)

  const drugs = new Map()
  for (const drug of results) {
    const brand = drug.openfda?.brand_name?.[0]
    if (!brand || drugs.has(brand.toLowerCase())) continue
    drugs.set(brand.toLowerCase(), {
      brand,
      generic: drug.openfda.generic_name?.[0],
      type: drug.openfda.product_type?.[0],
      uses: clip(drug.purpose, 200) ?? clip(drug.indications_and_usage, 300),
      page: pageLink(brand),
    })
  }
  return drugs.size ? JSON.stringify([...drugs.values()].slice(0, 6)) : 'No matching FDA labels.'
}

export async function getDrugLabel({ name }) {
  const q = clean(name)
  if (!q) return 'Empty drug name.'
  const [drug] = await query(byName(q), 1)
  if (!drug) return 'No FDA label found under this name.'
  const brand = drug.openfda?.brand_name?.[0]
  return JSON.stringify({
    brand,
    generic: drug.openfda?.generic_name?.[0],
    type: drug.openfda?.product_type?.[0],
    page: brand && pageLink(brand),
    purpose: clip(drug.purpose, 500),
    uses: clip(drug.indications_and_usage, 2000),
    dosage: clip(drug.dosage_and_administration, 2000),
    boxedWarning: clip(drug.boxed_warning, 1500),
    warnings: clip(drug.warnings ?? drug.warnings_and_cautions, 2000),
    doNotUse: clip(drug.contraindications ?? drug.do_not_use, 1000),
    sideEffects: clip(drug.adverse_reactions, 1500),
    interactions: clip(drug.drug_interactions, 1500),
  })
}
