// Lists every folder that has a folio.json on the landing page. Run: node build.mjs
// With --check, it only validates the folders and leaves index.html alone.
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const fields = ['title', 'authors', 'date', 'contributor', 'url', 'pin']
const errors = []

const escape = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c])
// Plain text, except that <i>, <sup> and <sub> are allowed for mathematics.
const rich = s => escape(s).replace(/&lt;(\/?(?:i|sup|sub))&gt;/g, '<$1>')
const isLink = s => typeof s === 'string' && /^https:\/\/[^\s"<>]+$/.test(s)

function validDate(s) {
  const m = /^(\d{4})(?:-(\d\d)(?:-(\d\d))?)?$/.exec(s)
  if (!m) return false
  const [y, mo, d] = [+m[1], +(m[2] ?? 1), +(m[3] ?? 1)]
  const t = new Date(Date.UTC(y, mo - 1, d))
  return t.getUTCMonth() === mo - 1 && t.getUTCDate() === d
}

function read(slug) {
  const fail = message => errors.push(`${slug}: ${message}`)
  const has = file => existsSync(join(root, slug, file))
  let f
  try { f = JSON.parse(readFileSync(join(root, slug, 'folio.json'), 'utf8')) }
  catch (e) { return void fail(`folio.json is not valid JSON (${e.message})`) }
  if (!f || typeof f !== 'object' || Array.isArray(f)) return void fail('folio.json must be an object')

  const before = errors.length
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail('name the folder with lowercase letters, digits and hyphens')
  for (const key of Object.keys(f)) if (!fields.includes(key)) fail(`unknown field "${key}" in folio.json`)
  for (const key of ['title', 'authors']) if (typeof f[key] !== 'string' || !f[key].trim()) fail(`folio.json needs "${key}"`)
  if (typeof f.date !== 'string' || !validDate(f.date)) fail('"date" must be the paper’s date, as 2026, 2026-12 or 2026-12-09')
  if (f.contributor !== undefined && (typeof f.contributor !== 'string' || !f.contributor.trim())) fail('"contributor" must be your name')
  if (f.url !== undefined && !isLink(f.url)) fail('"url" must start with https://')
  if (f.pin !== undefined && typeof f.pin !== 'number') fail('"pin" must be a number')

  if (!has('folio.html')) fail('folio.html is missing')
  else {
    const html = readFileSync(join(root, slug, 'folio.html'), 'utf8')
    if (!html.includes('href="../index.html"')) fail('folio.html has no back arrow to ../index.html')
    if (/<(?:script|link|iframe|img)\b[^>]*\b(?:src|href)\s*=\s*["']?\s*(?:https?:)?\/\//i.test(html)) fail('folio.html loads a file from another site; keep every file in the folder')
  }
  if (errors.length > before) return
  return {...f, slug}
}

function entry(f) {
  const by = f.contributor && `Folio by ${f.url ? `<a href="${escape(f.url)}">${escape(f.contributor)}</a>` : escape(f.contributor)}`
  return `<li><a href="${f.slug}/folio.html">${rich(f.title)}</a> <span>${escape(f.authors)}, ${f.date.slice(0, 4)}${by ? ` · ${by}` : ''}</span></li>`
}

const folios = readdirSync(root, {withFileTypes: true})
  .filter(d => d.isDirectory() && existsSync(join(root, d.name, 'folio.json')))
  .map(d => read(d.name)).filter(Boolean)
  // Pinned folios first, in order; then the newest papers.
  .sort((a, b) => (a.pin ?? 1e9) - (b.pin ?? 1e9) || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
if (process.argv.includes('--check')) console.log(`${folios.length} folios are ready to list.`)
else {
  const file = join(root, 'index.html'), page = readFileSync(file, 'utf8')
  const marks = /(<!-- folios -->)[\s\S]*(<!-- \/folios -->)/
  if (!marks.test(page)) throw new Error('index.html has lost its <!-- folios --> markers')
  writeFileSync(file, page.replace(marks, (_, open, close) => `${open}\n${folios.map(entry).join('\n')}\n${close}`))
  console.log(`Listed ${folios.length} folios.`)
}
