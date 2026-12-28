import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck, FlaskConical, FileCheck2, Globe } from 'lucide-react'
import { getCompanyDocuments, getGalleryItems } from '@/lib/data'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, SITE_URL, buildFaqJsonLd } from '@/components/seo/JsonLd'
import { CTABanner, FAQAccordion, PdfDownloads, QualityTrio } from '@/components/sections/CommonSections'
import { CertificationsShowcase } from '@/components/sections/CertificationsShowcase'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Pet Supplement Quality & Regulatory Compliance | NovaPet Nutra',
  description:
    'Pet supplements supplied from FDA-registered, cGMP-compliant and FSSC 22000-certified facilities under ISO 9001 systems. Lot COAs, optional ISO/IEC 17025 testing, AAFCO & EU guidance.',
  alternates: { canonical: '/quality-compliance' },
}

const QC_HERO_IMG =
  'https://cdn.sanity.io/images/r4jusytk/production/65809772c3d1377f63af12a654b00883cfadc0ec-1270x706.jpg'

const EXPORT_COMPLIANCE_MATRIX = [
  {
    market: 'United States (US)',
    framework: 'FDA-registered facility · AAFCO model profiles · NASC-aligned',
    labeling: 'Guaranteed Analysis, official AAFCO ingredient names, structure/function copy only',
    documents: 'Batch COA (ISO/IEC 17025 option), lot coding, FBA carton & drop-test prep',
  },
  {
    market: 'European Union & UK',
    framework: 'EU Regulation (EC) No 767/2009 · Complementary Feed',
    labeling: 'Analytical constituents, feed additive categories, EU/UK responsible business operator',
    documents: 'Batch COA, Certificate of Origin, Export Health / Veterinary Certificate',
  },
  {
    market: 'Australia',
    framework: 'DAFF Biosecurity & APVMA-compliant nutritional positioning',
    labeling: 'Species feeding directions, non-therapeutic nutritional wording, batch traceability',
    documents: 'Raw material origin declarations, thermal-process statements, lot COA',
  },
]

const LOT_TEST_SCOPE = [
  { category: 'Active Potency Assay', method: 'HPLC / ICP-OES / CFU plate count', timing: 'Every finished lot' },
  { category: 'Heavy Metals Panel', method: 'Lead (Pb), Arsenic (As), Cadmium (Cd), Mercury (Hg)', timing: 'Every finished lot' },
  { category: 'Microbiology & Pathogens', method: 'Total Plate Count, Yeast & Mold, Salmonella, E. coli', timing: 'Every finished lot' },
  { category: 'Format-Specific Physics', method: 'Water Activity (Aw < 0.60), Peroxide Value (PV), Friability, Torque', timing: 'In-process + release' },
]

const COMPLIANCE_FAQS = [
  {
    question: 'What is the difference between an FDA-registered facility and product endorsement?',
    answer:
      'FDA facility registration confirms that our manufacturing site is listed with the FDA and open to inspection. Pet supplements do not receive individual agency product endorsement, so compliant labels state "Manufactured in an FDA-registered facility" without implying product endorsement.',
  },
  {
    question: 'Does every production lot ship with a Certificate of Analysis (COA)?',
    answer:
      'Yes. Every production batch—including 500-unit pilot runs—receives a lot-specific COA matching the printed batch code on your jars, pouches, or bottles, with independent ISO/IEC 17025 accredited lab verification available on request.',
  },
  {
    question: 'Do you check our label artwork before printing to prevent compliance holds?',
    answer:
      'Yes. Our pre-press compliance review checks Guaranteed Analysis layout, species-specific feeding directions, and claim wording so you avoid unapproved drug claims or marketplace listing suppressions.',
  },
  {
    question: 'How long do you archive retained factory samples from each production lot?',
    answer:
      'We archive sealed physical retain samples from every shipped lot in our climate-controlled QA room for the full labeled shelf life, allowing objective root-cause testing if any transit or storage question ever arises.',
  },
  {
    question: 'Can you supply documentation for Amazon FBA and international 3PL intake?',
    answer:
      'Yes. We provide lot-matched COAs, commercial invoices, packing lists, Certificates of Origin, and Export Health documentation aligned with US FBA, EU/UK, and Australian import intake requirements.',
  },
]

export default async function QualityCompliancePage() {
  const [documents, certDocs] = await Promise.all([
    getCompanyDocuments(),
    getGalleryItems({ categories: ['certification'] }),
  ])

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Pet Supplement Quality Assurance & Global Regulatory Compliance',
    url: `${SITE_URL}/quality-compliance`,
    image: QC_HERO_IMG,
    description:
      'cGMP, FSSC 22000, ISO 9001 quality systems, lot-level ISO/IEC 17025 COA testing, and US/EU/UK/Australia export compliance for B2B pet supplement brands.',
    publisher: {
      '@type': 'Organization',
      name: 'NovaPet Nutra',
      url: SITE_URL,
    },
  }

  return (
    <>
      <JsonLd data={webPageJsonLd} />
      <JsonLd data={buildFaqJsonLd(COMPLIANCE_FAQS)} />

      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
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
              facilities under ISO 9001 systems, with full lot COAs and optional ISO/IEC 17025 third-party lab
              testing for US, EU, UK, and Australian markets.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="px-5 py-2.5 rounded-full bg-brand-gold hover:bg-brand-goldHover text-brand-ink text-xs font-extrabold transition-colors"
              >
                Request Compliance Pack &amp; Sample COA →
              </Link>
              <Link
                href="/insights/fda-registered-vs-approved-pet-supplements"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors"
              >
                Read Compliant US Label Guide
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/20 shadow-xl">
              <Image
                src={QC_HERO_IMG}
                alt="Quality compliance specialist inspecting sealed pet supplement jars on an FDA-registered cGMP packaging line"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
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
              body: 'Formulas are structured around AAFCO nutrient profiles and formatted with clear Guaranteed Analysis tables. Our facility is FDA-registered (facility registration confirms inspection status rather than agency product endorsement).',
            },
            {
              icon: Globe,
              title: 'EU, UK & Australia Export Documentation',
              body: 'We support international importers with complementary feed compliance reviews, additive checks, raw-material origin statements, and export health documentation.',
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

        {/* Global Export Compliance Matrix */}
        <div className="space-y-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              EXPORT READINESS BY REGION
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              US, EU, UK &amp; Australia Pet Supplement Compliance Matrix
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-brand-creamDeep text-brand-ink font-extrabold">
                <tr>
                  <th className="px-4 py-3 border-b border-brand-border">Destination Market</th>
                  <th className="px-4 py-3 border-b border-brand-border">Regulatory Framework</th>
                  <th className="px-4 py-3 border-b border-brand-border">Labeling Requirements</th>
                  <th className="px-4 py-3 border-b border-brand-border">Factory Documentation</th>
                </tr>
              </thead>
              <tbody>
                {EXPORT_COMPLIANCE_MATRIX.map((row) => (
                  <tr key={row.market} className="border-b border-brand-border/60 last:border-b-0">
                    <td className="px-4 py-3 font-extrabold text-brand-ink whitespace-nowrap">{row.market}</td>
                    <td className="px-4 py-3 text-brand-muted">{row.framework}</td>
                    <td className="px-4 py-3 text-brand-muted">{row.labeling}</td>
                    <td className="px-4 py-3 text-brand-muted">{row.documents}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lot-Release Analytical Testing Scope */}
        <div className="space-y-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              BATCH RELEASE PROTOCOL
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              Standard Analytical &amp; Physical QC Scope Per Lot
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LOT_TEST_SCOPE.map((item) => (
              <div key={item.category} className="bg-white rounded-2xl border border-brand-border p-5 space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
                  {item.timing}
                </div>
                <h3 className="font-extrabold text-sm text-brand-ink">{item.category}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.method}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-xs font-extrabold">
          <Link href="/about-us/certifications" className="text-amber-800 hover:text-brand-ink">
            View Full Certifications List →
          </Link>
          <Link href="/our-facility" className="text-brand-ink hover:text-amber-800">
            Explore Our cGMP Pet Supplement Factory →
          </Link>
          <Link
            href="/insights/how-to-choose-pet-supplement-contract-manufacturer"
            className="text-brand-ink hover:text-amber-800"
          >
            2027 Contract Manufacturer Buyer Checklist →
          </Link>
        </div>
      </section>

      <CertificationsShowcase items={certDocs} compact />
      <QualityTrio />
      <PdfDownloads documents={documents} />
      <FAQAccordion faqs={COMPLIANCE_FAQS} title="Quality, COA & Regulatory Compliance FAQ" />
      <CTABanner />
    </>
  )
}
