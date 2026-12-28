#!/usr/bin/env node
/**
 * NovaPet Nutra — Official Google Search Console Direct Read-Only CLI
 * Talks ONLY to Google official endpoints (accounts.google.com, oauth2.googleapis.com, searchconsole.googleapis.com).
 * Supports BOTH:
 *   1. Official OAuth 2.0 Desktop App (.secrets/pet-oauth-client.json) — default when present
 *   2. Official Service Account (.secrets/pet-gsc-service-account.json) — via --auth sa
 *
 * Usage:
 *   node FRONTED/scripts/gsc-report.mjs
 *   node FRONTED/scripts/gsc-report.mjs --days 7
 *   node FRONTED/scripts/gsc-report.mjs --inspect https://novapetnutra.com/
 *   node FRONTED/scripts/gsc-report.mjs --auth sa
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { exec } from 'node:child_process'

const SECRETS_DIR = path.resolve(import.meta.dirname, '..', '.secrets')
const OAUTH_CLIENT_PATH = path.join(SECRETS_DIR, 'pet-oauth-client.json')
const OAUTH_TOKEN_PATH = path.join(SECRETS_DIR, 'pet-oauth-token.json')
const SA_KEY_PATH = fs.existsSync(path.join(SECRETS_DIR, 'pet-gsc-service-account.json'))
  ? path.join(SECRETS_DIR, 'pet-gsc-service-account.json')
  : path.join(SECRETS_DIR, 'gsc-service-account.json')

const DEFAULT_SITE = process.env.GSC_SITE_URL || 'sc-domain:novapetnutra.com'
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'

function parseArgs(argv) {
  const args = { days: 28, inspect: null, site: DEFAULT_SITE, auth: 'auto' }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--days' && argv[i + 1]) args.days = Math.max(1, parseInt(argv[++i], 10) || 28)
    else if (argv[i] === '--inspect' && argv[i + 1]) args.inspect = argv[++i]
    else if (argv[i] === '--site' && argv[i + 1]) args.site = argv[++i]
    else if (argv[i] === '--auth' && argv[i + 1]) args.auth = argv[++i].toLowerCase()
  }
  return args
}

function base64url(input) {
  return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

async function getServiceAccountToken(creds) {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claim = base64url(
    JSON.stringify({
      iss: creds.client_email,
      scope: SCOPE,
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  )
  const unsigned = `${header}.${claim}`
  const signer = crypto.createSign('RSA-SHA256')
  signer.update(unsigned)
  const signature = signer
    .sign(creds.private_key, 'base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
  })
  const json = await res.json()
  if (!res.ok || !json.access_token) {
    throw new Error(`Service Account OAuth error (${res.status}): ${JSON.stringify(json)}`)
  }
  return json.access_token
}

function openBrowser(url) {
  if (process.platform === 'win32') {
    exec(`start "" "${url.replace(/"/g, '\\"')}"`)
  } else if (process.platform === 'darwin') {
    exec(`open "${url.replace(/"/g, '\\"')}"`)
  }
}

async function getOAuthDesktopToken() {
  const raw = JSON.parse(fs.readFileSync(OAUTH_CLIENT_PATH, 'utf8'))
  const cfg = raw.installed || raw.web
  if (!cfg?.client_id || !cfg?.client_secret) {
    throw new Error(`Invalid OAuth client JSON in ${OAUTH_CLIENT_PATH}`)
  }

  // 1. Reuse or refresh existing saved token
  if (fs.existsSync(OAUTH_TOKEN_PATH)) {
    const saved = JSON.parse(fs.readFileSync(OAUTH_TOKEN_PATH, 'utf8'))
    if (saved.access_token && saved.expiry_date && Date.now() < saved.expiry_date - 60_000) {
      return saved.access_token
    }
    if (saved.refresh_token) {
      const res = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: cfg.client_id,
          client_secret: cfg.client_secret,
          refresh_token: saved.refresh_token,
          grant_type: 'refresh_token',
        }),
      })
      const refreshed = await res.json()
      if (res.ok && refreshed.access_token) {
        const updated = {
          ...saved,
          access_token: refreshed.access_token,
          expiry_date: Date.now() + (refreshed.expires_in || 3600) * 1000,
        }
        fs.writeFileSync(OAUTH_TOKEN_PATH, JSON.stringify(updated, null, 2), 'utf8')
        return updated.access_token
      }
    }
  }

  // 2. First-time interactive loopback authorization
  const state = crypto.randomBytes(16).toString('hex')
  const { code, redirectUri } = await new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const u = new URL(req.url || '/', 'http://127.0.0.1')
        if (u.pathname !== '/oauth2callback') {
          res.writeHead(404)
          res.end('Not Found')
          return
        }
        const err = u.searchParams.get('error')
        const returnedCode = u.searchParams.get('code')
        const returnedState = u.searchParams.get('state')

        if (err) {
          res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(`<h3>Google Authorization Cancelled: ${err}</h3>`)
          server.close()
          reject(new Error(`OAuth error: ${err}`))
          return
        }
        if (!returnedCode || returnedState !== state) {
          res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end('<h3>Invalid OAuth callback state.</h3>')
          server.close()
          reject(new Error('Invalid OAuth callback state'))
          return
        }

        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end('<h2>Google Search Console Authorized!</h2><p>You can close this tab and return to your terminal.</p>')
        const addr = server.address()
        const port = typeof addr === 'object' && addr ? addr.port : 0
        server.close()
        resolve({ code: returnedCode, redirectUri: `http://127.0.0.1:${port}/oauth2callback` })
      } catch (e) {
        server.close()
        reject(e)
      }
    })

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      const port = typeof addr === 'object' && addr ? addr.port : 0
      const redirect = `http://127.0.0.1:${port}/oauth2callback`
      const authUrl =
        'https://accounts.google.com/o/oauth2/v2/auth?' +
        new URLSearchParams({
          client_id: cfg.client_id,
          redirect_uri: redirect,
          response_type: 'code',
          scope: SCOPE,
          access_type: 'offline',
          prompt: 'consent',
          state,
        }).toString()

      console.log('\n[ACTION REQUIRED] Opening Google Official Sign-In in your browser...')
      console.log('If it does not open automatically, copy this URL into your browser:\n')
      console.log(authUrl)
      console.log('\nWaiting for authorization callback on http://127.0.0.1:' + port + ' ...')
      openBrowser(authUrl)
    })

    setTimeout(() => {
      server.close()
      reject(new Error('Timed out waiting for Google OAuth authorization (5 min).'))
    }, 300_000)
  })

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: cfg.client_id,
      client_secret: cfg.client_secret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  })
  const tokenJson = await tokenRes.json()
  if (!tokenRes.ok || !tokenJson.access_token) {
    throw new Error(`OAuth code exchange failed (${tokenRes.status}): ${JSON.stringify(tokenJson)}`)
  }

  const toSave = {
    access_token: tokenJson.access_token,
    refresh_token: tokenJson.refresh_token,
    expiry_date: Date.now() + (tokenJson.expires_in || 3600) * 1000,
    scope: tokenJson.scope,
  }
  fs.writeFileSync(OAUTH_TOKEN_PATH, JSON.stringify(toSave, null, 2), 'utf8')
  console.log('Saved OAuth refresh token locally to .secrets/pet-oauth-token.json (gitignored).\n')
  return toSave.access_token
}

async function gscFetch(url, token, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })
  const text = await res.text()
  let data = null
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = { raw: text }
  }
  if (!res.ok) {
    throw new Error(`GSC API error (${res.status}) on ${url}: ${JSON.stringify(data)}`)
  }
  return data
}

function fmtDate(d) {
  return d.toISOString().slice(0, 10)
}

async function resolveSiteUrl(token, preferredSite) {
  const list = await gscFetch('https://www.googleapis.com/webmasters/v3/sites', token)
  const sites = (list?.siteEntry || []).map((s) => s.siteUrl)
  if (sites.includes(preferredSite)) return preferredSite
  if (sites.includes('https://novapetnutra.com/')) return 'https://novapetnutra.com/'
  if (sites.length > 0) return sites[0]
  throw new Error('No verified GSC properties found for this Google account.')
}

async function main() {
  const args = parseArgs(process.argv.slice(2))

  let token = null
  let authMode = ''
  if ((args.auth === 'auto' || args.auth === 'oauth') && fs.existsSync(OAUTH_CLIENT_PATH)) {
    authMode = 'OAuth 2.0 (Desktop)'
    token = await getOAuthDesktopToken()
  } else if (fs.existsSync(SA_KEY_PATH)) {
    authMode = 'Service Account'
    const creds = JSON.parse(fs.readFileSync(SA_KEY_PATH, 'utf8'))
    token = await getServiceAccountToken(creds)
  } else {
    console.error(`No credentials found in ${SECRETS_DIR}.`)
    process.exit(1)
  }

  const siteUrl = await resolveSiteUrl(token, args.site)

  if (args.inspect) {
    const result = await gscFetch(
      'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
      token,
      {
        method: 'POST',
        body: JSON.stringify({ inspectionUrl: args.inspect, siteUrl }),
      }
    )
    const idx = result?.inspectionResult?.indexStatusResult || {}
    console.log('\n=== GSC URL INSPECTION ===')
    console.log(`Auth Mode:     ${authMode}`)
    console.log(`Property:      ${siteUrl}`)
    console.log(`URL:           ${args.inspect}`)
    console.log(`Verdict:       ${idx.verdict || 'UNKNOWN'}`)
    console.log(`Coverage:      ${idx.coverageState || 'UNKNOWN'}`)
    console.log(`Last Crawl:    ${idx.lastCrawlTime || 'Never'}`)
    console.log(`Google Canon.: ${idx.googleCanonical || 'N/A'}`)
    console.log(`Robots State:  ${idx.robotsTxtState || 'N/A'}`)
    return
  }

  const end = new Date()
  end.setDate(end.getDate() - 2)
  const start = new Date(end)
  start.setDate(start.getDate() - (args.days - 1))
  const startDate = fmtDate(start)
  const endDate = fmtDate(end)
  const encodedSite = encodeURIComponent(siteUrl)

  const [sitemaps, totals, queries, pages] = await Promise.all([
    gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps`, token),
    gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`, token, {
      method: 'POST',
      body: JSON.stringify({ startDate, endDate }),
    }),
    gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`, token, {
      method: 'POST',
      body: JSON.stringify({ startDate, endDate, dimensions: ['query'], rowLimit: 20 }),
    }),
    gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`, token, {
      method: 'POST',
      body: JSON.stringify({ startDate, endDate, dimensions: ['page'], rowLimit: 20 }),
    }),
  ])

  console.log(`\n================ GSC OFFICIAL REPORT (${siteUrl}) ================`)
  console.log(`Auth Mode:  ${authMode}`)
  console.log(`Date Range: ${startDate} -> ${endDate} (${args.days} days)`)

  console.log('\n[1] Sitemaps:')
  const smList = sitemaps?.sitemap || []
  if (smList.length === 0) {
    console.log('  (No sitemaps found)')
  } else {
    for (const sm of smList) {
      const contents = (sm.contents || [])
        .map((c) => `${c.type}: submitted=${c.submitted}, indexed=${c.indexed}`)
        .join(' | ')
      console.log(`  - ${sm.path} | errors=${sm.errors} warnings=${sm.warnings} | ${contents}`)
    }
  }

  const t = totals?.rows?.[0]
  console.log('\n[2] Overall Performance:')
  if (t) {
    console.log(
      `  Clicks: ${t.clicks} | Impressions: ${t.impressions} | CTR: ${(t.ctr * 100).toFixed(2)}% | Avg Position: ${t.position.toFixed(1)}`
    )
  } else {
    console.log('  (No search analytics data yet for this period)')
  }

  console.log('\n[3] Top Queries:')
  if (!queries?.rows?.length) {
    console.log('  (No query data yet)')
  } else {
    for (const r of queries.rows) {
      console.log(
        `  - "${r.keys[0]}" | clicks=${r.clicks} impr=${r.impressions} ctr=${(r.ctr * 100).toFixed(1)}% pos=${r.position.toFixed(1)}`
      )
    }
  }

  console.log('\n[4] Top Pages:')
  if (!pages?.rows?.length) {
    console.log('  (No page data yet)')
  } else {
    for (const r of pages.rows) {
      console.log(
        `  - ${r.keys[0]} | clicks=${r.clicks} impr=${r.impressions} ctr=${(r.ctr * 100).toFixed(1)}% pos=${r.position.toFixed(1)}`
      )
    }
  }
  console.log('===================================================================\n')
}

main().catch((err) => {
  console.error('\nGSC Direct Connection Error:', err.message)
  process.exit(1)
})
