/**
 * Gera as variantes responsivas (AVIF, WebP e JPEG) usadas no site.
 * Uso opcional: `npm run images`
 *
 * As fotos são ilustrativas e vêm do Unsplash. Este script baixa os arquivos
 * originais para .cache/images e salva o resultado em public/images.
 */
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const OUT_DIR = path.join(ROOT, 'public', 'images')
const CACHE_DIR = path.join(ROOT, '.cache', 'images')

const unsplash = (id, params) => `https://images.unsplash.com/${id}?fm=jpg&q=90&${params}`

const IMAGES = [
  {
    name: 'hero-smile',
    rawUrl: unsplash('photo-1548142813-c348350df52b', 'w=1600&h=2000&fit=crop'),
    widths: [640, 960, 1280],
    ratio: [4, 5],
  },
  {
    name: 'clinic-consult',
    rawUrl: unsplash('photo-1606811841689-23dfddce3e95', 'w=1600&h=1280&fit=crop'),
    widths: [640, 960, 1280],
    ratio: [5, 4],
  },
  {
    name: 'team-helena',
    rawUrl: unsplash('photo-1559839734-2b71ea197ec2', 'w=1200&h=800&fit=crop'),
    widths: [400, 800],
    ratio: [4, 5],
  },
  {
    name: 'team-rafael',
    rawUrl: unsplash('photo-1612349317150-e413f6a5b16d', 'w=1200&h=800&fit=crop'),
    widths: [400, 800],
    ratio: [4, 5],
  },
  {
    name: 'team-camila',
    rawUrl: unsplash('photo-1594824476967-48c8b964273f', 'w=1400&h=2100&fit=crop'),
    // Recorte fechado no rosto e ombros: evita o nome bordado no uniforme da foto original.
    extract: { left: 300, top: 30, width: 800, height: 1000 },
    widths: [400, 800],
    ratio: [4, 5],
  },
  {
    name: 'gallery-operatory',
    rawUrl: unsplash('photo-1616391182219-e080b4d1043a', 'w=1600&h=1000&fit=crop'),
    widths: [640, 960, 1280],
    ratio: [16, 10],
  },
  {
    name: 'gallery-bright',
    rawUrl: unsplash('photo-1629909615184-74f495363b67', 'w=1600&h=1067&fit=crop'),
    widths: [640, 960],
    ratio: [3, 2],
  },
  {
    name: 'gallery-natural',
    rawUrl: unsplash('photo-1609207825181-52d3214556dd', 'w=1600&h=1067&fit=crop'),
    widths: [640, 960],
    ratio: [3, 2],
  },
  {
    name: 'gallery-detail',
    rawUrl: unsplash('photo-1607613009820-a29f7bb81c04', 'w=1200&h=1200&fit=crop'),
    widths: [480, 800],
    ratio: [1, 1],
  },
]

async function fetchRaw(image) {
  await mkdir(CACHE_DIR, { recursive: true })
  const file = path.join(CACHE_DIR, `${image.name}.jpg`)
  try {
    const info = await stat(file)
    if (info.size > 10_000) return readFile(file)
  } catch {
    // cache miss — baixa abaixo
  }

  const response = await fetch(image.rawUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; LuminaPortfolio/1.0)' },
  })
  if (!response.ok) {
    throw new Error(`Falha ao baixar ${image.name}: ${response.status}`)
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  await writeFile(file, buffer)
  return buffer
}

async function buildImage(image) {
  const raw = await fetchRaw(image)
  const [ratioW, ratioH] = image.ratio

  let base = sharp(raw)
  if (image.extract) {
    base = sharp(raw).extract(image.extract)
  }

  const results = []
  for (const width of image.widths) {
    const height = Math.round((width * ratioH) / ratioW)
    const resize = { width, height, fit: 'cover', position: 'centre' }

    for (const format of ['avif', 'webp', 'jpg']) {
      const output = path.join(OUT_DIR, `${image.name}-${width}.${format}`)
      const pipeline = base.clone().resize(resize)
      if (format === 'avif') {
        await pipeline.avif({ quality: 54, effort: 4 }).toFile(output)
      } else if (format === 'webp') {
        await pipeline.webp({ quality: 78, effort: 4 }).toFile(output)
      } else {
        await pipeline.jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(output)
      }
      const info = await stat(output)
      results.push(`${path.basename(output)} (${Math.round(info.size / 1024)} KB)`)
    }
  }
  console.log(`${image.name}: ${results.join(', ')}`)
}

await mkdir(OUT_DIR, { recursive: true })
for (const image of IMAGES) {
  await buildImage(image)
}
console.log('Imagens geradas em public/images.')
