import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, SITE_URL, buildFaqJsonLd } from '@/components/seo/JsonLd'
import { CTABanner, FAQAccordion, QualityTrio } from '@/components/sections/CommonSections'

export const metadata: Metadata = {
  title: '5-Step Custom Pet Supplement Process | NovaPet Nutra',
  description:
    'From NDA brief and 7-day bench samples to cGMP production, ISO-17025 COA lab testing, and global FBA/3PL delivery.',
  alternates: { canonical: '/our-process' },
}

const FACILITY_LINE_IMG =
  'https://cdn.sanity.io/images/r4jusytk/production/57ceb9edcc1c973e30dd6728136727ff6ac2e6e4-1273x711.jpg'

const STEPS = [
  {
    step: '01',
    title: 'Formula Brief, Consultation & Mutual NDA',
    timeline: 'Days 1–2',
    deliverable: 'Signed Mutual NDA + itemized quote + species safety screening',
    qcGate: 'Verify active compatibility, target COGS, and US/EU/UK label requirements',
    details:
      'Share your existing formula, reference benchmark, or concept through our RFQ form. We sign a Mutual NDA upfront and review species safety exclusions, active targets, and packaging scope before bench work begins.',
  },
  {
    step: '02',
    title: 'Bench R&D & Palatability Sampling',
    timeline: '7–10 Business Days',
    deliverable: 'Physical bench prototypes dispatched via DHL Express',
    qcGate: 'Approve chew texture, aroma, powder flow, or liquid/paste consistency',
    details:
      'Our chemists compound bench prototypes across your chosen dosage format (chewable tablet/soft chew, capsule, powder, drop, or paste) and ship samples via DHL Express for acceptance testing.',
  },
  {
    step: '03',
    title: 'Packaging, Artwork & Pre-Press Label Review',
    timeline: 'Prior to Bulk Run',
    deliverable: 'Exact container dielines + pre-press label check',
    qcGate: 'Guaranteed Analysis formatting for US (AAFCO profile references), EU, or UK feed-label norms',
    details:
      'Select PET or PCR jars, barrier pouches, calibrated droppers, metered pumps, or ABL tubes. We provide dielines and check label formatting before print plates are locked.',
  },
  {
    step: '04',
    title: 'cGMP Bulk Manufacturing & In-Process QC',
    timeline: '18–35 Days',
    deliverable: 'Batch manufacturing records + full lot genealogy',
    qcGate: '<38°C cold extrusion, water-activity (Aw) control, <35% RH powder blending, ±3% check-weighing & metal detection',
    details:
      'Incoming raw materials are quarantined and verified prior to batching. Production runs in FDA-registered, cGMP-compliant and FSSC 22000-certified facilities under ISO 9001 systems with continuous in-process checks.',
  },
  {
    step: '05',
    title: 'Lot COA Release & Global DDP Logistics',
    timeline: 'Pre-Dispatch',
    deliverable: 'Full lot COA (optional ISO/IEC 17025 lab testing) + FBA/3PL prep & DDP shipping',
    qcGate: 'Active specs, heavy metals (Pb, As, Cd, Hg), microbiology & final carton inspection',
    details:
      'Every finished batch is released with a complete lot COA, with independent ISO/IEC 17025 third-party lab testing available upon request. Upon COA sign-off, we complete FBA/3PL prep and dispatch via air or ocean DDP.',
  },
]

const PROCESS_FAQS = [
  {
    question: 'How long does a full private label or custom OEM run take from brief to dispatch?',
    answer:
      'Bench samples for custom formulas ship in 7–10 business days. Once formula and label artwork are approved, turnkey private label production completes in 18–25 days, and custom OEM runs complete in 25–35 days. Real-time shelf-life stability testing runs over the product’s target shelf life (typically 12+ months) and is scheduled separately.',
  },
  {
    question: 'Can we inspect physical samples before bulk production?',
    answer:
      'Yes. We ship bench samples via DHL Express so your team can approve texture, aroma, and packaging fit before locking in bulk production.',
  },
  {
    question: 'What quality systems and COA testing are included?',
    answer:
      'Products are supplied from FDA-registered, cGMP-compliant and FSSC 22000-certified facilities under ISO 9001 systems. Every batch ships with a full lot COA, with independent ISO/IEC 17025 third-party testing available upon request.',
  },
  {
    question: 'Can you ship directly to Amazon FBA or 3PL fulfillment centers?',
    answer:
      'Yes. We support FBA prep including FNSKU labeling, lot/expiry coding, induction sealing, master carton labeling, and DDP palletized delivery to US, EU, and UK warehouses.',
  },
]

export default function OurProcessPage() {
  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: '5-Step Custom Pet Supplement OEM/ODM Manufacturing Process',
    description:
      'How NovaPet Nutra takes dog, cat, and equine supplements from Mutual NDA brief and bench sampling through cGMP manufacturing, ISO/IEC 17025 COA release, and global DDP delivery.',
    image: FACILITY_LINE_IMG,
    totalTime: 'P32D',
    step: STEPS.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.title,
      text: `${s.details} Deliverable: ${s.deliverable}.`,
      url: `${SITE_URL}/our-process#step-${s.step}`,
    })),
  }

  return (
    <>
      <JsonLd data={howToJsonLd} />
      <JsonLd data={buildFaqJsonLd(PROCESS_FAQS)} />

      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs
              light
              items={[
                { name: 'Home', href: '/' },
                { name: 'Our 5-Step Process', href: '/our-process' },
              ]}
            />
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Our 5-Step <span className="text-brand-goldText">OEM / ODM Process</span>
            </h1>
            <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl leading-relaxed">
              A transparent, milestone-driven manufacturing workflow built to take your pet supplement from NDA
              concept to retail shelf with fixed quality checkpoints and lot-level ISO/IEC 17025 COA release.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="px-5 py-2.5 rounded-full bg-brand-gold hover:bg-brand-goldHover text-brand-ink text-xs font-extrabold transition-colors"
              >
                Request Sample &amp; Production Timeline →
              </Link>
              <Link
                href="/our-facility"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors"
              >
                Inspect Our cGMP Facility
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/20 shadow-xl">
              <Image
                src={FACILITY_LINE_IMG}
                alt="Cleanroom cGMP pet supplement contract manufacturing and inspection line at NovaPet Nutra"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {STEPS.map((s) => (
          <div
            key={s.step}
            id={`step-${s.step}`}
            className="soft-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6"
          >
            <div className="shrink-0">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold text-brand-ink font-extrabold text-lg flex items-center justify-center">
                {s.step}
              </div>
              <div className="text-[11px] font-extrabold text-amber-800 mt-2 text-center">{s.timeline}</div>
            </div>
            <div className="space-y-3">
              <h2 className="text-xl font-extrabold text-brand-ink">{s.title}</h2>
              <p className="text-sm text-brand-muted leading-relaxed">{s.details}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-brand-cream border border-brand-border p-3">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
                    Milestone Deliverable
                  </div>
                  <div className="text-xs font-semibold text-brand-ink mt-1">{s.deliverable}</div>
                </div>
                <div className="rounded-xl bg-brand-creamDeep border border-brand-border p-3">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
                    Quality Control Gate
                  </div>
                  <div className="text-xs font-semibold text-brand-ink mt-1">{s.qcGate}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Deep-dive guides links */}
        <div className="pt-6 flex flex-wrap items-center gap-4 text-xs font-extrabold">
          <Link
            href="/insights/how-to-choose-pet-supplement-contract-manufacturer"
            className="text-amber-800 hover:text-brand-ink"
          >
            2027 Contract Manufacturer Buyer Checklist →
          </Link>
          <Link
            href="/insights/pet-supplement-factory-vs-trading-company"
            className="text-brand-ink hover:text-amber-800"
          >
            7 Ways to Verify a Direct Factory →
          </Link>
          <Link
            href="/insights/fda-registered-vs-approved-pet-supplements"
            className="text-brand-ink hover:text-amber-800"
          >
            Compliant US Pet Label Language Guide →
          </Link>
        </div>
      </section>

      <QualityTrio />
      <FAQAccordion faqs={PROCESS_FAQS} title="OEM Manufacturing Process & QC FAQ" />
      <CTABanner />
    </>
  )
}
