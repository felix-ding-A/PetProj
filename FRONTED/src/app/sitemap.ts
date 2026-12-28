import type { MetadataRoute } from 'next'
import {
  ALLOWED_DOSAGE_MANUFACTURING_SLUGS,
  ALLOWED_DOSAGE_SHORT_SLUGS,
  getActiveProducts,
  getInsights,
} from '@/lib/data'
import { SITE_URL } from '@/components/seo/JsonLd'

// Fixed W3C YYYY-MM-DD date for static commercial pages (bump only on substantive page updates)
const CORE_LASTMOD = '2026-12-28'

function toW3CDate(iso?: string): string {
  if (!iso) return CORE_LASTMOD
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return CORE_LASTMOD
  return d.toISOString().slice(0, 10)
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, insights] = await Promise.all([
    getActiveProducts(),
    getInsights(),
  ])

  const coreRoutes = [
    { path: '/', priority: 1.0 },
    ...ALLOWED_DOSAGE_MANUFACTURING_SLUGS.map((s) => ({ path: `/${s}`, priority: 0.9 })),
    { path: '/custom-formulation', priority: 0.9 },
    { path: '/our-process', priority: 0.8 },
    { path: '/contact-us', priority: 0.9 },
    { path: '/quality-compliance', priority: 0.8 },
    { path: '/our-facility', priority: 0.8 },
    { path: '/about-us', priority: 0.7 },
    { path: '/about-us/certifications', priority: 0.7 },
    { path: '/faq', priority: 0.7 },
    { path: '/privacy-policy', priority: 0.3 },
    { path: '/private-label', priority: 0.9 },
    ...ALLOWED_DOSAGE_SHORT_SLUGS.map((f) => ({ path: `/private-label/${f}`, priority: 0.8 })),
    { path: '/insights', priority: 0.7 },
  ]

  const entries: MetadataRoute.Sitemap = coreRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: CORE_LASTMOD,
    changeFrequency: 'weekly',
    priority: r.priority,
  }))

  // Active private label product landing pages (with product imagery & Product JSON-LD)
  for (const p of products) {
    entries.push({
      url: `${SITE_URL}/private-label/${p.form}/${p.slug}`,
      lastModified: CORE_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.75,
    })
  }

  // Insights & industry whitepaper articles (real Sanity update timestamp)
  for (const post of insights) {
    entries.push({
      url: `${SITE_URL}/insights/${post.slug}`,
      lastModified: toW3CDate(post.updatedAt || post.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  }

  return entries
}
