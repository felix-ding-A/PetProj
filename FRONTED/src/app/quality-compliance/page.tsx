import type { Metadata } from 'next'
import Link from 'next/link'
import { ShieldCheck, FlaskConical, FileCheck2, Globe } from 'lucide-react'
import { getCompanyDocuments, getGalleryItems } from '@/lib/data'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner, PdfDownloads, QualityTrio } from '@/components/sections/CommonSections'
import { CertificationsShowcase } from '@/components/sections/CertificationsShowcase'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Pet Supplement Quality & Regulatory Compliance | NovaPet Nutra',
  description:
    'Pet supplements supplied from FDA-registered, cGMP-compliant and FSSC 22000-certified facilities under ISO 9001 systems. Lot COAs, optional ISO/IEC 17025 testing, AAFCO & EU guidance.',
  alternates: { canonical: '/quality-compliance' },
}

export default async function QualityCompliancePage() {
  const [documents, certDocs] = await Promise.all([
    getCompanyDocuments(),
    getGalleryItems({ categories: ['certification'] }),
  ])

  return (
    <>
      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: 'Home', href: '/' },
              { name: 'Quality & Compliance', href: '/quality-compliance' },
            ]}
          />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Quality Assurance &amp; <span className="text-brand-goldText">Global Compliance</span>
          </h1>
          <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl leading-relaxed">
            Products are supplied from FDA-registered, cGMP-compliant and FSSC 22000-certified manufacturing
            facilities under ISO 9001 systems, with full lot COAs and optional ISO/IEC 17025 third-party lab testing.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'cGMP-Compliant, ISO 9001 & FSSC 22000 Controls',
              body: 'Strict raw-material quarantine, supplier COA verification, allergen line-clearance SOPs, and batch record traceability from incoming drum to finished carton.',
            },
            {
              icon: FlaskConical,
              title: 'Lot COAs & Optional ISO/IEC 17025 Third-Party Testing',
              body: 'Each finished batch ships with a complete lot COA covering active specifications, heavy metals (Lead, Arsenic, Cadmium, Mercury), pathogens (Salmonella, E. coli), yeast, mold, and water activity—with independent ISO/IEC 17025 lab testing available upon request.',
            },
            {
              icon: FileCheck2,
              title: 'US Market Labeling (AAFCO Profiles & NASC Alignment)',
              body: 'Where substantiation exists, formulas are designed to AAFCO nutrient profiles and formatted with clear Guaranteed Analysis tables. Note: our facility is FDA-registered (dietary supplements are not "FDA approved").',
            },
            {
              icon: Globe,
              title: 'EU & UK Complementary Feed Documentation',
              body: 'We support EU/UK importers with feed-material compliance reviews, additive registration checks, and export health documentation.',
            },
          ].map((card) => {
            const Icon = card.icon
            return (
              <div key={card.title} className="soft-card rounded-3xl p-7 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-brand-creamDeep flex items-center justify-center text-amber-800">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-extrabold text-brand-ink">{card.title}</h2>
                <p className="text-sm text-brand-muted leading-relaxed">{card.body}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/about-us/certifications" className="text-xs font-extrabold text-amber-800 hover:text-brand-ink">
            View Full Certifications List →
          </Link>
          <span className="text-brand-border">|</span>
          <Link href="/our-facility" className="text-xs font-extrabold text-amber-800 hover:text-brand-ink">
            Explore Our cGMP Pet Supplement Factory →
          </Link>
        </div>
      </section>

      <CertificationsShowcase items={certDocs} compact />
      <QualityTrio />
      <PdfDownloads documents={documents} />
      <CTABanner />
    </>
  )
}

