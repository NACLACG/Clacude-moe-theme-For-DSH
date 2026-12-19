/**
 * Host half of the Claude Moe theme.
 *
 * The desktop client changes its localhost port on launch, so browser storage
 * (localStorage) is not durable for a profile. The display name and avatar are
 * stored in the Harness JSON storage under a plugin-owned unit, and exposed to
 * the browser half through one authenticated, same-origin route.
 *
 * The Host also serves the original theme's startup splash assets and injects
 * the boot overlay that covers the page while client plugins load.
 */

import { createReadStream, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const NS = 'claude-moe-theme'
const PROFILE_ROUTE = `/api/${NS}/profile`
const UNIT_NAME = 'claude_moe_theme'
const TABLE = 'profile'
const KEY = 'me'
const NAME_LIMIT = 32
const FONT_NAME_LIMIT = 80
const DEFAULT_CHINESE_FONT = 'Source Han Sans SC'
const DEFAULT_ENGLISH_FONT = 'SAO UI'
const AVATAR_LIMIT = 2 * 1024 * 1024
const MAX_BODY_BYTES = 4 * 1024 * 1024
const SPLASH_ROUTE = `/${NS}/splash`
const SPLASH_SOURCE = new URL('./splash/', import.meta.url)
let splashBootScript = null

function readSplashBootScript() {
  if (splashBootScript !== null) return splashBootScript
  try {
    const text = readFileSync(fileURLToPath(new URL('boot.js', SPLASH_SOURCE)), 'utf8')
    splashBootScript = text.includes('</script') ? '' : text
  } catch {
    splashBootScript = ''
  }
  return splashBootScript
}
const SPLASH_FILES = new Map([
  ['/boot.js', { file: 'boot.js', type: 'text/javascript; charset=utf-8' }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/assets/claude-closed.js', { file: 'assets/claude-closed.js', type: 'text/javascript; charset=utf-8' }],
  ['/assets/eyes-frames.js', { file: 'assets/eyes-frames.js', type: 'text/javascript; charset=utf-8' }],
  ['/assets/sound.js', { file: 'assets/sound.js', type: 'text/javascript; charset=utf-8' }],
  ['/assets/video/awake-playback.mp4', { file: 'assets/video/awake-playback.mp4', type: 'video/mp4' }],
])

/** Normalize a display name the same way the browser half does. */
function normalizeName(value) {
  if (typeof value !== 'string') return ''
  const cleaned = value
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return Array.from(cleaned).slice(0, NAME_LIMIT).join('')
}

/** Normalize one local font-family name; the browser resolves and falls back. */
function normalizeFontName(value) {
  if (typeof value !== 'string') return ''
  const cleaned = value
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return Array.from(cleaned).slice(0, FONT_NAME_LIMIT).join('')
}

/** Accept only the small, browser-generated avatar data URLs. */
function isAvatarDataUrl(value) {
  return typeof value === 'string'
    && value.length <= AVATAR_LIMIT
    && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
}

function readableProfile(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return {
      displayName: '',
      avatar: null,
      chineseFont: DEFAULT_CHINESE_FONT,
      englishFont: DEFAULT_ENGLISH_FONT,
    }
  }
  return {
    displayName: normalizeName(value.displayName),
    avatar: isAvatarDataUrl(value.avatar) ? value.avatar : null,
    chineseFont: normalizeFontName(value.chineseFont) || DEFAULT_CHINESE_FONT,
    englishFont: normalizeFontName(value.englishFont) || DEFAULT_ENGLISH_FONT,
  }
}

function validatedProfile(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('invalid-profile')
  }
  if (typeof value.displayName !== 'string') throw new Error('invalid-display-name')
  const avatar = value.avatar === undefined || value.avatar === null ? null : value.avatar
  if (avatar !== null && !isAvatarDataUrl(avatar)) throw new Error('invalid-avatar')
  for (const key of ['chineseFont', 'englishFont']) {
    if (value[key] !== undefined && value[key] !== null && typeof value[key] !== 'string') {
      throw new Error('invalid-' + (key === 'chineseFont' ? 'chinese-font' : 'english-font'))
    }
  }
  return {
    displayName: normalizeName(value.displayName),
    avatar,
    chineseFont: normalizeFontName(value.chineseFont) || DEFAULT_CHINESE_FONT,
    englishFont: normalizeFontName(value.englishFont) || DEFAULT_ENGLISH_FONT,
  }
}

function sendJson(res, status, body) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-cache',
  })
  res.end(JSON.stringify(body))
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    let settled = false
    const fail = (message) => {
      if (settled) return
      settled = true
      reject(new Error(message))
    }
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        fail('body-too-large')
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (settled) return
      settled = true
      if (chunks.length === 0) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        reject(new Error('invalid-json'))
      }
    })
    req.on('error', () => fail('body-read-failed'))
  })
}

function sendText(res, status, body, headers = {}) {
  res.writeHead(status, {
    'content-type': 'text/plain; charset=utf-8',
    'cache-control': 'no-store',
    ...headers,
  })
  res.end(body)
}

function parseByteRange(value, size) {
  if (typeof value !== 'string') return null
  const match = /^bytes=(\d*)-(\d*)$/.exec(value.trim())
  if (match === null) return null
  const [, startText, endText] = match
  if (startText === '' && endText === '') return null
  let start
  let end
  if (startText === '') {
    const suffix = Number(endText)
    if (!Number.isFinite(suffix) || suffix <= 0) return null
    start = Math.max(0, size - suffix)
    end = size - 1
  } else {
    start = Number(startText)
    end = endText === '' ? size - 1 : Number(endText)
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= size || end < start) return null
  return { start, end: Math.min(end, size - 1) }
}

function serveSplashFile(req, res, entry) {
  const filePath = fileURLToPath(new URL(entry.file, SPLASH_SOURCE))
  let stat
  try {
    stat = statSync(filePath)
  } catch {
    sendText(res, 404, 'Not found')
    return
  }
  if (!stat.isFile()) {
    sendText(res, 404, 'Not found')
    return
  }
  const size = stat.size
  const etag = `"${size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`
  const range = typeof req.headers.range === 'string' ? parseByteRange(req.headers.range, size) : null
  if (range === null && req.headers['if-none-match'] === etag) {
    res.writeHead(304, { etag, 'cache-control': 'no-cache' })
    res.end()
    return
  }
  const headers = {
    'content-type': entry.type,
    'cache-control': 'no-cache',
    'x-content-type-options': 'nosniff',
    'accept-ranges': 'bytes',
    etag,
    ...(range === null
      ? { 'content-length': String(size) }
      : {
          'content-length': String(range.end - range.start + 1),
          'content-range': `bytes ${range.start}-${range.end}/${size}`,
        }),
  }
  res.writeHead(range === null ? 200 : 206, headers)
  if (req.method === 'HEAD') {
    res.end()
    return
  }
  const stream = createReadStream(filePath, range === null ? undefined : { start: range.start, end: range.end })
  stream.on('error', () => { res.destroy() })
  stream.pipe(res)
}

function serveSplash(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('allow', 'GET, HEAD')
    sendText(res, 405, 'Method not allowed')
    return
  }
  let pathname
  try {
    pathname = new URL(req.url || '/', 'http://localhost').pathname
  } catch {
    sendText(res, 400, 'Bad request')
    return
  }
  if (!pathname.startsWith(SPLASH_ROUTE)) {
    sendText(res, 404, 'Not found')
    return
  }
  const entry = SPLASH_FILES.get(pathname.slice(SPLASH_ROUTE.length))
  if (entry === undefined) {
    sendText(res, 404, 'Not found')
    return
  }
  serveSplashFile(req, res, entry)
}

export function apply(ctx) {
  ctx.on('webserver/index-inject', (table) => {
    const text = readSplashBootScript()
    if (text !== '') table.push({ kind: 'script', placement: 'body', text })
  })

  ctx.inject(['webServer'], (scope) => {
    const get = name => (typeof scope.get === 'function' ? scope.get(name) : scope[name])
    const webServer = get('webServer')
    if (!webServer || typeof webServer.register !== 'function') return
    scope.effect(() => webServer.register({
      kind: 'prefix',
      path: SPLASH_ROUTE,
      handler: serveSplash,
    }), 'claude-moe-theme: startup splash assets')
  })

  ctx.inject(['webServer', 'storage', 'storage.backend.json'], (scope) => {
    const get = name => (typeof scope.get === 'function' ? scope.get(name) : scope[name])
    const webServer = get('webServer')
    const storage = get('storage')
    if (!webServer || typeof webServer.register !== 'function') return
    if (!storage || !storage.backend || typeof storage.backend.get !== 'function') return
    const backend = storage.backend.get('json')
    if (!backend || !backend.kv || typeof backend.kv.open !== 'function') return

    scope.effect(() => {
      let queue = Promise.resolve()
      const unitPromise = backend.kv.open({
        name: UNIT_NAME,
        version: 1,
        tables: [TABLE],
        hasGlobal: false,
        layout: 'single',
      })
      // A failed open is reported by the route; this handler keeps Node from
      // treating the rejection as unhandled before a request arrives.
      unitPromise.catch(() => {})

      const processRequest = async (body) => {
        const unit = await unitPromise
        if (!body || body.action === 'get') {
          const all = await unit.loadAll()
          const record = all && all.tables && all.tables[TABLE]
            ? all.tables[TABLE][KEY]
            : undefined
          return readableProfile(record)
        }
        if (body.action === 'set') {
          const next = validatedProfile(body.profile)
          await unit.putRecord(TABLE, KEY, next)
          return next
        }
        throw new Error('unsupported-action')
      }

      const off = webServer.register({
        kind: 'exact',
        path: PROFILE_ROUTE,
        handler: (req, res) => {
          if (req.method !== 'POST') {
            sendJson(res, 405, { ok: false, code: 'method-not-allowed' })
            return
          }
          readJsonBody(req).then((body) => {
            const task = queue.then(() => processRequest(body))
            queue = task.then(() => {}, () => {})
            return task
          }).then((value) => {
            sendJson(res, 200, { ok: true, value })
          }).catch((error) => {
            const message = error instanceof Error ? error.message : String(error)
            const known = message === 'body-too-large'
              || message === 'invalid-json'
              || message === 'body-read-failed'
              || message === 'unsupported-action'
              || message.startsWith('invalid-')
            sendJson(res, 200, {
              ok: false,
              code: known ? message : 'internal',
              message,
            })
          })
        },
      })

      return async () => {
        if (typeof off === 'function') off()
        try {
          const unit = await unitPromise
          await unit.close()
        } catch {}
      }
    }, 'claude-moe-theme: profile storage and route')
  })
}
