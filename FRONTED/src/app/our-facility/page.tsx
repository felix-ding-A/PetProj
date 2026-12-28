import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getCompanyDocuments, getDosageForms, getGalleryItems } from '@/lib/data'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, buildFaqJsonLd, buildOrganizationJsonLd } from '@/components/seo/JsonLd'
import { CTABanner, FAQAccordion, PdfDownloads } from '@/components/sections/CommonSections'
import { FacilityGallery } from '@/components/sections/FacilityGallery'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'cGMP Pet Supplement Factory & Capacity | NovaPet Nutra',
  description:
    'Inside our FDA-registered cGMP pet supplement factory: cold-extrusion lines, encapsulation suites, powder blending, nitrogen bottling, and vacuum paste lines.',
  alternates: { canonical: '/our-facility' },
}

const FLOOR_HERO_IMG =
  'https://cdn.sanity.io/images/r4jusytk/production/ce4b76a9be2d21def625fdade131fc98e558b6b8-1269x707.jpg'

const IN_PROCESS_CONTROLS = [
  {
    line: 'Cold-Extruded Soft Chews',
    controls: 'Barrel & die temp < 38°C · Water Activity Aw < 0.60 · Piece weight & friability checks',
  },
  {
    line: 'Encapsulation & Sprinkles',
    controls: 'Low-static blending · ±3% automated check-weighing · Inline ferrous/non-ferrous metal detection',
  },
  {
    line: 'Meal Toppers & Stick Packs',
    controls: 'Dehumidified room < 35% RH · 80–120 mesh check-sieve · Rare-earth magnet traps · Bulk density scoop calibration',
  },
  {
    line: 'Liquid Drops & Marine Oils',
    controls: 'Food-grade nitrogen tank & headspace purge · Peroxide Value (PV) verification · Digital cap-torque & induction seal QC',
  },
  {
    line: 'Nutritional Pastes & Gels',
    controls: 'Vacuum high-shear emulsification · 4°C–40°C thermal cycle stability · Ultrasonic ABL/PBL tube crimping',
  },
]

const FACILITY_FAQS = [
  {
    question: 'Are all five pet supplement dosage forms manufactured inside your own facility?',
    answer:
      'Yes. We operate dedicated in-house lines for cold-extruded soft chews/chewable tablets, capsules (gelatin, HPMC, twist-open sprinkles), powders/stick packs, liquid drops/oils, and vacuum-emulsified pastes/gels under one cGMP quality system.',
  },
  {
    question: 'Can we verify the factory via a live video walkthrough or on-site audit?',
    answer:
      'Yes. We welcome both live video walkthroughs of our active production suites and scheduled on-site audits in Xi’an, Shaanxi, China—alongside full legal entity and D-U-N-S® (975262249) credential verification.',
  },
  {
    question: 'How do you prevent cross-contamination between dog, cat, and allergen-sensitive batches?',
    answer:
      'Every line changeover follows documented wet/dry sanitation SOPs, swab clearance checks, and raw-material quarantine before the next formula is released to batching.',
  },
  {
    question: 'What is the minimum and maximum order capacity at your facility?',
    answer:
      'Private label pilot runs start at 500 units per SKU (1,000 units for laminated paste tubes), scaling cleanly through 5,000–20,000+ unit wholesale runs without changing plants or re-qualifying tooling.',
  },
  {
    question: 'Do you handle export palletizing and DDP shipping directly to US, EU, UK, and AU 3PLs?',
    answer:
      'Yes. Our warehouse team prepares ISTA-ready master cartons, FBA/3PL pallet labels, export customs filings, and door-to-warehouse DDP air or ocean shipments.',
  },
]

export default async function OurFacilityPage() {
  const [forms, documents, galleryItems] = await Promise.all([
    getDosageForms(),
    getCompanyDocuments(),
    getGalleryItems({ categories: ['facility', 'packaging', 'lab'] }),
  ])

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildFaqJsonLd(FACILITY_FAQS)} />

      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs
              light
              items={[
                { name: 'Home', href: '/' },
                { name: 'Our Facility & Capacity', href: '/our-facility' },
              ]}
            />
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Direct cGMP <span className="text-brand-goldText">Pet Supplement Factory</span> &amp; Capacity
            </h1>
            <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl leading-relaxed">
              Purpose-built cleanrooms engineered for direct-from-factory 500-unit pilot launches and global
              wholesale scale across all 5 pet supplement dosage forms—backed by Shaanxi Ginkvora Biotechnology
              Co., Ltd. (D-U-N-S®: 975262249).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="px-5 py-2.5 rounded-full bg-brand-gold hover:bg-brand-goldHover text-brand-ink text-xs font-extrabold transition-colors"
              >
                Book Live Video Factory Tour →
              </Link>
              <Link
                href="/insights/pet-supplement-factory-vs-trading-company"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors"
              >
                7 Ways to Verify a Direct Factory
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/20 shadow-xl">
              <Image
                src={FLOOR_HERO_IMG}
                alt="Direct cGMP pet supplement factory production floor with stainless steel blenders and encapsulation lines"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="soft-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white">
          <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[320px]">
            <Image
              src="/images/facility/ginkvora-cgmp-factory.webp"
              alt="Shaanxi Ginkvora Biotechnology Co., Ltd. manufacturing facility exterior"
              width={1400}
              height={788}
              unoptimized
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
              A GINKVORA SUB-BRAND · XI&apos;AN, CHINA
            </span>
            <h2 className="text-2xl font-extrabold text-brand-ink leading-tight">
              Shaanxi Ginkvora Biotechnology Co., Ltd.
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              NovaPet Nutra operates as Ginkvora&apos;s dedicated pet supplement contract manufacturing division,
              combining cGMP-compliant and FSSC 22000-certified production lines with ISO 9001 quality management
              and D-U-N-S® verified trade transparency (975262249).
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-extrabold">
              <Link href="/quality-compliance" className="text-amber-800 hover:text-brand-ink">
                Quality &amp; COA Standards →
              </Link>
              <Link href="/our-process" className="text-brand-ink hover:text-amber-800">
                5-Step OEM Process →
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { metric: '500 Units', label: 'Private Label Pilot MOQ' },
            { metric: '< 38°C', label: 'No-Heat Cold Extrusion' },
            { metric: '< 35% RH', label: 'Dehumidified Powder Suites' },
            { metric: '18–28 Days', label: 'Turnkey Production Lead Time' },
          ].map((m) => (
            <div key={m.label} className="soft-card rounded-2xl p-6 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-brand-ink">{m.metric}</div>
              <div className="text-xs font-semibold text-brand-muted mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-brand-border overflow-hidden">
          <div className="px-6 py-4 bg-brand-ink text-white font-extrabold text-sm">
            Production Line Capabilities &amp; MOQ Matrix
          </div>
          <div className="divide-y divide-brand-border">
            {forms.map((f) => (
              <div key={f.slug} className="p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-center text-sm">
                <Link href={`/${f.slug}`} className="font-extrabold text-brand-ink hover:text-amber-800">
                  {f.name} →
                </Link>
                <div className="text-xs text-brand-muted">{f.specs.formats}</div>
                <div className="text-xs font-bold text-brand-ink">{f.moq}</div>
                <div className="text-xs text-amber-800 font-bold">{f.leadTime}</div>
              </div>
            ))}
          </div>
        </div>

        {/* In-Process QC Checkpoints by Line */}
        <div className="space-y-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              FLOOR-LEVEL PROCESS CONTROL
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              In-Process QC Checkpoints Across All 5 Lines
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {IN_PROCESS_CONTROLS.map((item) => (
              <div key={item.line} className="bg-white rounded-2xl border border-brand-border p-5 space-y-2">
                <h3 className="font-extrabold text-sm text-brand-ink">{item.line}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.controls}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-extrabold pt-2">
            <Link
              href="/insights/how-to-choose-pet-supplement-contract-manufacturer"
              className="text-amber-800 hover:text-brand-ink"
            >
              2027 Contract Manufacturer Buyer Checklist →
            </Link>
            <Link
              href="/insights/2026-pet-supplement-contract-manufacturing-whitepaper"
              className="text-brand-ink hover:text-amber-800"
            >
              2027 Pet Supplement Manufacturing Whitepaper →
            </Link>
          </div>
        </div>
      </section>

      <FacilityGallery items={galleryItems} />
      <PdfDownloads documents={documents} />
      <FAQAccordion faqs={FACILITY_FAQS} title="Factory Audit, Capacity & Export FAQ" />
      <CTABanner />
    </>
  )
}
