/**
 * Local-only content management service for the Aramis Flower Shop site.
 *
 * Starts ONLY on 127.0.0.1, reads/writes ONLY src/data/*.json and
 * public/images/{products,categories,wizard/*}. No database, no cloud auth,
 * no production exposure, no git commits.
 *
 *   node cms/server.mjs
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  DATA_FILES,
  IMAGE_DIRS,
  IMAGE_FS_DIRS,
  validateSingleFile,
} from './validate.mjs'

const CMS_DIR = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(CMS_DIR, '..')
const DATA_DIR = path.join(ROOT, 'src', 'data')
const PUBLIC_DIR = path.join(ROOT, 'public')
const IMAGE_ROOTS = Object.values(IMAGE_FS_DIRS).map((d) => path.join(ROOT, d))
const ALLOWED_ORIGINS = new Set([
  'http://127.0.0.1:4175',
  'http://localhost:4175',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
  'http://localhost:4173',
])
const MAX_BODY = 12 * 1024 * 1024
const PORT = Number(process.env.CMS_PORT || 4175)
const HOST = '127.0.0.1'

const MIME = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
}

const send = (res, status, body, type = 'application/json; charset=utf-8') => {
  res.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body))
}

const json = (res, status, obj) => send(res, status, obj)

/** Resolve a whitelisted relative path and reject traversal or symlink escapes. */
function safeResolve(rel, roots = IMAGE_ROOTS) {
  if (typeof rel !== 'string' || !rel.startsWith('./')) {
    throw new Error('Path must be relative and start with "./"')
  }
  if (rel.includes('\0') || rel.includes('\\') || rel.includes('..')) {
    throw new Error('Path traversal is not allowed')
  }
  const full = path.resolve(PUBLIC_DIR, rel)
  const inside = (candidate, allowed) =>
    allowed.some((r) => candidate === r || candidate.startsWith(r + path.sep))
  if (!inside(full, roots)) throw new Error('Path is outside approved directories')

  const realRoots = roots.map((r) => fs.realpathSync(r))
  const parent = path.dirname(full)
  if (!fs.existsSync(parent)) throw new Error('Parent directory does not exist')
  const realParent = fs.realpathSync(parent)
  if (!inside(realParent, realRoots)) {
    throw new Error('Symlink escape is not allowed')
  }
  if (fs.existsSync(full)) {
    const realFile = fs.realpathSync(full)
    if (!inside(realFile, realRoots)) throw new Error('Symlink escape is not allowed')
  }
  return full
}

function readDataset() {
  const out = {}
  for (const name of DATA_FILES) {
    out[name] = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${name}.json`), 'utf8'))
  }
  return out
}

function writeJsonAtomic(file, value) {
  const tmp = `${file}.tmp-${process.pid}`
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2) + '\n', 'utf8')
  fs.renameSync(tmp, file)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY) {
        reject(new Error('Request body too large (max 12 MB)'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        reject(new Error('Invalid JSON body'))
      }
    })
    req.on('error', reject)
  })
}

const EXT_BY_MIME = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
}

function decodeImage(dataUrl) {
  const m = /^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(
    dataUrl || '',
  )
  if (!m) throw new Error('Unsupported image format (use WebP, JPEG or PNG)')
  const buf = Buffer.from(m[2], 'base64')
  const ext = EXT_BY_MIME[m[1]]
  const valid =
    (ext === 'png' && buf.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) ||
    (ext === 'jpg' && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) ||
    (ext === 'webp' &&
      buf.subarray(0, 4).toString() === 'RIFF' &&
      buf.subarray(8, 12).toString() === 'WEBP')
  if (!valid) throw new Error('Image data does not match its declared type')
  return { buf, ext }
}

const PREFIX = {
  products: 'product',
  categories: 'category',
  flowers: 'wizard_flower',
  wrappings: 'wizard_wrapping',
  decorations: 'wizard_decoration',
}

function slugify(text) {
  const ascii = String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  return ascii || 'image'
}

const uiFiles = {
  '/': ['ui.html', 'text/html; charset=utf-8'],
  '/cms': ['ui.html', 'text/html; charset=utf-8'],
  '/cms/': ['ui.html', 'text/html; charset=utf-8'],
  '/ui.js': ['ui.js', 'text/javascript; charset=utf-8'],
  '/cms/ui.js': ['ui.js', 'text/javascript; charset=utf-8'],
  '/ui.css': ['ui.css', 'text/css; charset=utf-8'],
  '/cms/ui.css': ['ui.css', 'text/css; charset=utf-8'],
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`)
  const pathname = url.pathname

  // Localhost only — blocks DNS rebinding via Host header.
  const host = (req.headers.host || '').split(':')[0].toLowerCase()
  if (host !== '127.0.0.1' && host !== 'localhost') {
    return json(res, 403, { error: 'Localhost only' })
  }
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
    const origin = req.headers.origin
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return json(res, 403, { error: 'Origin not allowed' })
    }
  }

  try {
    if (pathname === '/api/health' && req.method === 'GET') {
      return json(res, 200, { ok: true, host: HOST, port: PORT })
    }

    if (pathname === '/api/data' && req.method === 'GET') {
      return json(res, 200, readDataset())
    }

    const dataMatch = /^\/api\/data\/([a-z]+)$/.exec(pathname)
    if (dataMatch && req.method === 'PUT') {
      const name = dataMatch[1]
      if (!DATA_FILES.includes(name)) return json(res, 404, { error: 'Unknown data file' })
      const body = await readBody(req)
      const all = readDataset()
      const validated = validateSingleFile(name, body, all)
      writeJsonAtomic(path.join(DATA_DIR, `${name}.json`), validated)
      return json(res, 200, { ok: true, name, data: validated })
    }

    if (pathname === '/api/images' && req.method === 'GET') {
      const requested = url.searchParams.get('path')
      if (requested) {
        const full = safeResolve(requested)
        const ext = path.extname(full).toLowerCase()
        if (!MIME[ext]) throw new Error('Unsupported image extension')
        return send(res, 200, fs.readFileSync(full), MIME[ext])
      }
      const images = []
      for (const [dirKey, relDir] of Object.entries(IMAGE_DIRS)) {
        const fullDir = path.join(PUBLIC_DIR, relDir)
        for (const file of fs.readdirSync(fullDir).sort()) {
          if (MIME[path.extname(file).toLowerCase()]) {
            images.push({ dirKey, path: `./${relDir}/${file}` })
          }
        }
      }
      return json(res, 200, { images })
    }

    if (pathname === '/api/images' && req.method === 'POST') {
      const body = await readBody(req)
      const { dirKey, dataUrl, replace, slugHint, originalName } = body || {}
      if (!IMAGE_DIRS[dirKey]) throw new Error('Unknown image directory')
      const dirRel = IMAGE_DIRS[dirKey]

      let targetRel
      if (replace) {
        // Validate path BEFORE touching image bytes; preserve existing filename.
        const full = safeResolve(replace)
        if (!full.startsWith(path.join(PUBLIC_DIR, dirRel) + path.sep)) {
          throw new Error('Replacement target must be in the same image directory')
        }
        targetRel = replace
      }
      const { buf, ext } = decodeImage(dataUrl)
      if (replace) {
        const full = safeResolve(replace)
        const currentExt = path.extname(full).toLowerCase().replace('.jpeg', '.jpg')
        if (currentExt !== `.${ext}`) {
          throw new Error(`Replacement image must be ${currentExt} to keep the existing filename`)
        }
      } else {
        const base = slugify(slugHint || originalName || PREFIX[dirKey])
        let candidate = `${PREFIX[dirKey]}_${base}.${ext}`
        let n = 2
        while (fs.existsSync(path.join(PUBLIC_DIR, dirRel, candidate))) {
          candidate = `${PREFIX[dirKey]}_${base}-${n}.${ext}`
          n += 1
        }
        targetRel = `./${dirRel}/${candidate}`
      }
      const targetFull = safeResolve(targetRel)
      const tmp = `${targetFull}.tmp-${process.pid}`
      fs.writeFileSync(tmp, buf)
      fs.renameSync(tmp, targetFull)
      return json(res, 200, { ok: true, path: targetRel, bytes: buf.length })
    }

    // Used by the CMS UI iframe (served under /cms/ via the Vite dev proxy).
    if (pathname.startsWith('/images/') && req.method === 'GET') {
      const full = safeResolve(`.${pathname}`)
      const ext = path.extname(full).toLowerCase()
      if (!MIME[ext]) throw new Error('Unsupported image extension')
      return send(res, 200, fs.readFileSync(full), MIME[ext])
    }

    const ui = uiFiles[pathname]
    if (ui && req.method === 'GET') {
      return send(res, 200, fs.readFileSync(path.join(CMS_DIR, ui[0]), 'utf8'), ui[1])
    }

    return json(res, 404, { error: 'Not found' })
  } catch (err) {
    return json(res, 400, { error: err?.message || 'Bad request' })
  }
})

server.listen(PORT, HOST, () => {
  console.log(`Local CMS running at http://${HOST}:${PORT}/`)
  console.log('Editing only src/data/*.json and public/images/** — no git commits.')
})
