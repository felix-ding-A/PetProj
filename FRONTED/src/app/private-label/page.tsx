import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getActiveProducts, getDosageForms } from '@/lib/data'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, SITE_URL, buildFaqJsonLd } from '@/components/seo/JsonLd'
import { DosageCartoonSvg } from '@/components/illustrations/Mascots'
import { AddToQuoteButton, CTABanner, FAQAccordion } from '@/components/sections/CommonSections'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Private Label & White Label Pet Supplements | NovaPet Nutra',
  description:
    'Browse 50+ turnkey private label and white label pet supplement categories across chews, capsules, powders, liquid drops, and pastes. 500-unit pilot MOQ.',
  alternates: { canonical: '/private-label' },
}

const PILOT_BATCH_IMG =
  'https://cdn.sanity.io/images/r4jusytk/production/2ff837e93b1709485b0ccf84755fe33518337da6-1270x710.jpg'

const PRIVATE_LABEL_BENCHMARKS = [
  {
    format: 'Cold-Extruded Soft Chews',
    href: '/private-label/chewable-tablet',
    moq: '500 units / SKU',
    leadTime: '18–25 days',
    packaging: 'PET / PCR jars or stand-up zipper pouches',
    keySpec: '<38°C extrusion · Aw < 0.60',
  },
  {
    format: 'Pet & Feline Sprinkle Capsules',
    href: '/private-label/capsule',
    moq: '500 units / SKU',
    leadTime: '18–25 days',
    packaging: 'Amber HDPE bottles or foil blisters',
    keySpec: 'Gelatin, HPMC & twist-open shells',
  },
  {
    format: 'Meal Toppers & Stick Packs',
    href: '/private-label/powder',
    moq: '500 units / SKU',
    leadTime: '15–20 days',
    packaging: 'Calibrated scoop tubs or foil stick packs',
    keySpec: '<35% RH blending · 80–120 mesh',
  },
  {
    format: 'Liquid Drops & Marine Oils',
    href: '/private-label/drops',
    moq: '500 units / SKU',
    leadTime: '20–30 days',
    packaging: 'UV amber droppers or 2mL metered pumps',
    keySpec: 'Nitrogen flushing · PV/TOTOX control',
  },
  {
    format: 'Nutritional Pastes & Dental Gels',
    href: '/private-label/paste',
    moq: '1,000 units / SKU',
    leadTime: '20–30 days',
    packaging: 'ABL/PBL tubes or 60mL equine syringes',
    keySpec: 'Vacuum emulsification · 4–40°C stability',
  },
]

const PRIVATE_LABEL_FAQS = [
  {
    question: 'What is the minimum order quantity (MOQ) for private label pet supplements?',
    answer:
      'Pilot MOQs start at 500 units per SKU for stock private label soft chews, capsules, meal topper powders, and liquid drops, and 1,000 units for laminated paste tubes. This lets emerging brands validate repeat purchase rates before scaling to 5,000–20,000+ units.',
  },
  {
    question: 'Do 500-unit private label pilot batches still include a third-party COA?',
    answer:
      'Yes. Every shipped production lot—including 500-unit pilot runs—can be accompanied by an ISO/IEC 17025 accredited lab Certificate of Analysis covering active potency, heavy metals, and microbiology.',
  },
  {
    question: 'How much does private label pet supplement manufacturing cost per unit?',
    answer:
      'Turnkey private label units typically range from $1.80 to $6.50 per jar or pouch at 500-unit pilot volume depending on dosage form, active load, and packaging tier, dropping 18%–30% as order volume scales into 3,000–10,000+ units.',
  },
  {
    question: 'Can you review our label artwork for US, EU, UK, or Australia compliance?',
    answer:
      'Yes. We supply exact packaging dielines and run a pre-press compliance review checking Guaranteed Analysis formatting, ingredient declarations, and compliant structure/function phrasing before printing.',
  },
  {
    question: 'Can we start with private label and upgrade our top seller to a custom OEM formula later?',
    answer:
      'Yes. Many clients launch 1–3 catalog SKUs at 500 units to validate channel demand, then transition their top-selling SKU into an NDA-protected custom OEM formula with custom shapes or exclusive active blends.',
  },
]

export default async function PrivateLabelOverviewPage() {
  const [forms, activeProducts] = await Promise.all([getDosageForms(), getActiveProducts()])

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Private Label & White Label Pet Supplement Catalog',
    url: `${SITE_URL}/private-label`,
    image: PILOT_BATCH_IMG,
    description:
      'Turnkey private label and white label pet supplement manufacturing catalog across soft chews, capsules, powders, liquid drops, and nutritional pastes with 500-unit pilot MOQs.',
    provider: {
      '@type': 'Organization',
      name: 'NovaPet Nutra',
      url: SITE_URL,
    },
  }

  return (
    <>
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={buildFaqJsonLd(PRIVATE_LABEL_FAQS)} />

      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs
              light
              items={[
                { name: 'Home', href: '/' },
                { name: 'Private Label Catalog', href: '/private-label' },
              ]}
            />
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Private Label &amp; White Label{' '}
              <span className="text-brand-goldText">Pet Supplements</span>
            </h1>
            <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl leading-relaxed">
              Direct-from-factory private label &amp; white label pet supplement supplier offering{' '}
              {activeProducts.length} turnkey dog, cat, and small-pet categories across 5 in-house dosage lines
              with wholesale 500-unit pilot MOQs and DDP delivery to US, EU, UK &amp; AU 3PLs.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="px-5 py-2.5 rounded-full bg-brand-gold hover:bg-brand-goldHover text-brand-ink text-xs font-extrabold transition-colors"
              >
                Request 500-Unit Pilot Quote →
              </Link>
              <Link
                href="/insights/launch-pet-supplement-brand-500-unit-pilot-moq"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors"
              >
                500-Unit Pilot Launch Playbook
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/20 shadow-xl">
              <Image
                src={PILOT_BATCH_IMG}
                alt="500-unit pilot production batch of unbranded private label pet supplement jars on a cGMP cleanroom packaging table"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 5 Dosage Form Filter Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {forms.map((f) => {
            const count = activeProducts.filter((p) => p.form === f.shortSlug).length
            return (
              <Link
                key={f.shortSlug}
                href={`/private-label/${f.shortSlug}`}
                className="soft-card rounded-2xl p-4 flex flex-col items-center text-center gap-2"
              >
                <div
                  className="w-full h-24 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: f.pastelBg }}
                >
                  <DosageCartoonSvg form={f.shortSlug} className="w-16 h-16" />
                </div>
                <div className="font-extrabold text-sm text-brand-ink">{f.name}</div>
                <div className="text-[11px] font-bold text-amber-800">{count} Categories →</div>
              </Link>
            )
          })}
        </div>

        {/* 5-Format MOQ, Lead Time & Packaging Comparison Table */}
        <div className="space-y-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              TURNKEY PILOT BENCHMARKS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              Private Label MOQ, Lead Time &amp; Packaging by Format
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-brand-creamDeep text-brand-ink font-extrabold">
                <tr>
                  <th className="px-4 py-3 border-b border-brand-border">Dosage Format</th>
                  <th className="px-4 py-3 border-b border-brand-border">Pilot MOQ</th>
                  <th className="px-4 py-3 border-b border-brand-border">Lead Time</th>
                  <th className="px-4 py-3 border-b border-brand-border">Standard Packaging</th>
                  <th className="px-4 py-3 border-b border-brand-border">Core Engineering Control</th>
                </tr>
              </thead>
              <tbody>
                {PRIVATE_LABEL_BENCHMARKS.map((row) => (
                  <tr key={row.format} className="border-b border-brand-border/60 last:border-b-0">
                    <td className="px-4 py-3 font-extrabold text-brand-ink">
                      <Link href={row.href} className="hover:text-amber-800 underline">
                        {row.format}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-semibold text-amber-900 whitespace-nowrap">{row.moq}</td>
                    <td className="px-4 py-3 text-brand-muted whitespace-nowrap">{row.leadTime}</td>
                    <td className="px-4 py-3 text-brand-muted">{row.packaging}</td>
                    <td className="px-4 py-3 text-brand-muted">{row.keySpec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-extrabold">
            <Link
              href="/insights/cost-to-manufacture-private-label-pet-supplements"
              className="text-amber-800 hover:text-brand-ink"
            >
              See 7-line private label cost breakdown →
            </Link>
            <Link
              href="/insights/private-label-vs-custom-oem-pet-supplements"
              className="text-brand-ink hover:text-amber-800"
            >
              Private Label vs. Custom OEM comparison →
            </Link>
          </div>
        </div>

        {/* Grouped Catalog Preview */}
        {forms.map((f) => {
          const list = activeProducts.filter((p) => p.form === f.shortSlug)
          return (
            <div key={f.shortSlug} className="space-y-5">
              <div className="flex items-end justify-between border-b border-brand-border pb-3">
                <div>
                  <h2 className="text-2xl font-extrabold text-brand-ink">{f.name}</h2>
                  <p className="text-xs text-brand-muted mt-0.5">{f.moq} · {f.leadTime}</p>
                </div>
                <Link
                  href={`/private-label/${f.shortSlug}`}
                  className="text-xs font-extrabold text-amber-800 hover:text-brand-ink inline-flex items-center gap-1"
                >
                  <span>All {list.length} categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {list.slice(0, 6).map((prod) => (
                  <div key={prod.slug} className="soft-card rounded-2xl p-5 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/private-label/${prod.form}/${prod.slug}`}
                          className="font-extrabold text-sm text-brand-ink hover:text-amber-800"
                        >
                          {prod.name}
                        </Link>
                        <span className="px-2 py-0.5 rounded-full bg-brand-creamDeep text-[10px] font-extrabold text-amber-900 shrink-0">
                          {prod.skuCount} SKUs
                        </span>
                      </div>
                      <p className="text-xs text-brand-muted mt-1.5 line-clamp-2">{prod.shortDescription}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-brand-border/60">
                      <Link
                        href={`/private-label/${prod.form}/${prod.slug}`}
                        className="text-xs font-extrabold text-amber-800 hover:text-brand-ink"
                      >
                        View Details →
                      </Link>
                      <AddToQuoteButton
                        form={prod.form}
                        productSlug={prod.slug}
                        label={prod.name}
                        moqTier={prod.moq}
                        compact
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      <FAQAccordion faqs={PRIVATE_LABEL_FAQS} title="Private Label Pet Supplement FAQ" />
      <CTABanner />
    </>
  )
}
