// Calcula el color dominante de cada imagen en HERO y genera src/data/heroColors.ts.
// Uso: node scripts/extract-hero-colors.mjs
import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'
import { HERO } from '../src/data/heroImages.ts'

const BUCKET_SIZE = 24 // agrupa colores cercanos para hallar el más frecuente

async function dominantColor(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())

  const { data, info } = await sharp(buf)
    .resize(80, 80, { fit: 'inside' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const buckets = new Map()
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    // Ignora extremos casi blancos/negros: rara vez son el color "temático" de la foto.
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    if (max > 245 && min > 235) continue
    if (max < 12) continue

    const key = [
      Math.round(r / BUCKET_SIZE),
      Math.round(g / BUCKET_SIZE),
      Math.round(b / BUCKET_SIZE),
    ].join(',')

    const entry = buckets.get(key) ?? { count: 0, r: 0, g: 0, b: 0 }
    entry.count++
    entry.r += r
    entry.g += g
    entry.b += b
    buckets.set(key, entry)
  }

  let best = null
  for (const entry of buckets.values()) {
    if (!best || entry.count > best.count) best = entry
  }
  if (!best) return '#2a1e42' // fallback: coincide con el gradiente por defecto de DiaSection

  const r = Math.round(best.r / best.count)
  const g = Math.round(best.g / best.count)
  const b = Math.round(best.b / best.count)
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`
}

const entries = Object.entries(HERO)
const colors = {}
for (const [id, url] of entries) {
  try {
    colors[id] = await dominantColor(url)
    console.log(`${id}: ${colors[id]}`)
  } catch (err) {
    console.error(`Fallo en ${id} (${url}):`, err.message)
    colors[id] = '#2a1e42'
  }
}

const header = `// Color dominante por día, precalculado desde HERO (ver scripts/extract-hero-colors.mjs).
// Regenerar con: node scripts/extract-hero-colors.mjs
`
const body = `export const HERO_COLOR: Record<string, string> = ${JSON.stringify(colors, null, 2)}\n`

await writeFile(new URL('../src/data/heroColors.ts', import.meta.url), header + body)
console.log('\nEscrito src/data/heroColors.ts')
