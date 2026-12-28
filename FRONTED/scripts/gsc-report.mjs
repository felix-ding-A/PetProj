#!/usr/bin/env node
/**
 * NovaPet Nutra — Official Google Search Console Direct Read-Only CLI
 * Talks ONLY to Google official endpoints (oauth2.googleapis.com & searchconsole.googleapis.com).
 * Zero third-party services, zero npm dependencies.
 *
 * Usage:
 *   node FRONTED/scripts/gsc-report.mjs
 *   node FRONTED/scripts/gsc-report.mjs --days 7
 *   node FRONTED/scripts/gsc-report.mjs --inspect https://novapetnutra.com/
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const SECRETS_DIR = path.resolve(import.meta.dirname, '..', '.secrets')
const DEFAULT_KEY_PATH = fs.existsSync(path.join(SECRETS_DIR, 'pet-gsc-service-account.json'))
  ? path.join(SECRETS_DIR, 'pet-gsc-service-account.json')
  : path.join(SECRETS_DIR, 'gsc-service-account.json')
const KEY_PATH = process.env.GSC_KEY_PATH || DEFAULT_KEY_PATH
const DEFAULT_SITE = process.env.GSC_SITE_URL || 'sc-domain:novapetnutra.com'
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'

function parseArgs(argv) {
  const args = { days: 28, inspect: null, site: DEFAULT_SITE }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--days' && argv[i + 1]) args.days = Math.max(1, parseInt(argv[++i], 10) || 28)
    else if (argv[i] === '--inspect' && argv[i + 1]) args.inspect = argv[++i]
    else if (argv[i] === '--site' && argv[i + 1]) args.site = argv[++i]
  }
  return args
}

function base64url(input) {
  return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

async function getAccessToken(creds) {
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
    throw new Error(`OAuth token error (${res.status}): ${JSON.stringify(json)}`)
  }
  return json.access_token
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
  throw new Error(
    `No verified GSC properties accessible to this service account. Please add the service account email as a Restricted/Full user in GSC Settings -> Users and permissions.`
  )
}

async function main() {
  const args = parseArgs(process.argv.slice(2))

  if (!fs.existsSync(KEY_PATH)) {
    console.error(`\nMissing Google Service Account key file:\n  ${KEY_PATH}\n`)
    console.error('Place your downloaded JSON key at that path (it is gitignored) and re-run.')
    process.exit(1)
  }

  const creds = JSON.parse(fs.readFileSync(KEY_PATH, 'utf8'))
  const token = await getAccessToken(creds)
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
  end.setDate(end.getDate() - 2) // GSC has ~2 day reporting lag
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
