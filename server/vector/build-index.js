// Builds server/vector/index.json from FDA labels. Run with `npm run index`.
import { writeFile } from 'node:fs/promises'
import { setTimeout as sleep } from 'node:timers/promises'
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'
import { createEmbeddings } from './embeddings.js'
import { DRUGS } from './drugs.js'
import { pageLink } from '../fda.js'

const SECTIONS = {
  Uses: (d) => [d.purpose?.[0], d.indications_and_usage?.[0]],
  Warnings: (d) => [d.boxed_warning?.[0], d.warnings?.[0] ?? d.warnings_and_cautions?.[0]],
  'Side effects': (d) => [d.adverse_reactions?.[0] ?? d.stop_use?.[0]],
  Interactions: (d) => [d.drug_interactions?.[0] ?? d.ask_doctor_or_pharmacist?.[0]],
}
const CHUNKS_PER_SECTION = 2
const BATCH = 50

// Prefer a label whose only ingredient is this one, not a combination product.
async function findLabel(name) {
  const q = encodeURIComponent(`"${name}"`)
  const res = await fetch(`https://api.fda.gov/drug/label.json?search=openfda.generic_name:${q}&limit=50`)
  if (!res.ok) return null
  const { results } = await res.json()
  return results.find((d) => d.openfda?.generic_name?.[0]?.toLowerCase() === name) ?? null
}

const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 100 })
const chunks = []

for (const [name, aliases = ''] of DRUGS) {
  const label = await findLabel(name)
  const brand = label?.openfda?.brand_name?.[0]
  if (!brand) {
    console.warn(`Skipped, no single-ingredient label: ${name}`)
    continue
  }
  for (const [section, read] of Object.entries(SECTIONS)) {
    const text = read(label).filter(Boolean).join(' ').replace(/\s+/g, ' ')
    if (!text) continue
    for (const piece of (await splitter.splitText(text)).slice(0, CHUNKS_PER_SECTION)) {
      chunks.push({
        content: `${name}${aliases && ` (also: ${aliases})`}. ${section}: ${piece}`,
        metadata: { generic: name, brand, section, page: pageLink(brand) },
      })
    }
  }
  await sleep(300) // stay within openFDA's rate limit
}

const embeddings = createEmbeddings()
for (let i = 0; i < chunks.length; i += BATCH) {
  const batch = chunks.slice(i, i + BATCH)
  for (let attempt = 1; ; attempt++) {
    const vectors = await embeddings.embedDocuments(batch.map((c) => c.content))
    // The library returns empty vectors instead of throwing when a request fails.
    if (vectors.every((v) => v.length)) {
      batch.forEach((chunk, n) => (chunk.embedding = vectors[n].map((x) => +x.toFixed(5))))
      break
    }
    if (attempt === 6) throw new Error('Embedding kept failing. Check the key and its rate limits.')
    console.log('Embedding request failed (often a rate limit). Waiting 60s...')
    await sleep(60_000)
  }
  console.log(`Embedded ${Math.min(i + BATCH, chunks.length)} of ${chunks.length}`)
}

await writeFile(new URL('./index.json', import.meta.url), JSON.stringify(chunks))
console.log('Saved server/vector/index.json')
