import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getDosageForms, getEffects, getIngredients, getPets } from '@/lib/data'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, SITE_URL, buildFaqJsonLd } from '@/components/seo/JsonLd'
import { SpeciesCartoonSvg } from '@/components/illustrations/Mascots'
import { CTABanner, FAQAccordion, QualityTrio } from '@/components/sections/CommonSections'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Custom Pet Supplement Formulation R&D | NovaPet Nutra',
  description:
    'Bespoke pet supplement OEM/ODM formulation across dogs, cats & small pets, 16 health effects, 8 ingredient classes, and 5 dosage forms with 100% client IP.',
  alternates: { canonical: '/custom-formulation' },
}

const RD_LAB_IMG =
  'https://cdn.sanity.io/images/r4jusytk/production/46d252d63ccabf66e429f9ca12b4381504b78c4e-1269x709.jpg'

const CUSTOM_MILESTONES = [
  {
    stage: '1. Feasibility & Mutual NDA',
    timeline: 'Days 1–3',
    deliverable: 'Signed Mutual NDA, species toxicology check, active load & COGS estimate',
    ownership: '100% client brief protection',
  },
  {
    stage: '2. Bench Prototyping & Palatability',
    timeline: 'Weeks 1–3',
    deliverable: 'Physical bench samples shipped via DHL for texture, aroma & acceptance sign-off',
    ownership: 'Iterative texture & flavor tuning',
  },
  {
    stage: '3. Stability & Label Compliance',
    timeline: 'Weeks 3–6',
    deliverable: 'Accelerated aging (40°C / 75% RH), Aw/PV checks, US/EU/UK/AU label check',
    ownership: 'Full analytical spec sheet',
  },
  {
    stage: '4. Pilot & Bulk cGMP Production',
    timeline: '25–35 Days',
    deliverable: '1,500–2,000+ unit production run + ISO/IEC 17025 batch COA + DDP freight',
    ownership: '100% client-owned custom formula IP',
  },
]

const CUSTOM_FAQS = [
  {
    question: 'Do we own 100% of our custom pet supplement formula IP?',
    answer:
      'Yes. We sign a Mutual NDA before reviewing your product brief, and once R&D milestones are completed, your custom formula specification belongs exclusively to your brand and is never offered in our private label catalog.',
  },
  {
    question: 'What is the typical MOQ and R&D budget for a custom OEM pet supplement?',
    answer:
      'Custom OEM production runs typically start at 1,500–2,000 units per SKU depending on dosage format and packaging. Formulation R&D, bench sampling, and accelerated stability milestones generally range from $3,000 to $12,000 based on active complexity.',
  },
  {
    question: 'Can you formulate grain-free, chicken-free, or feline-safe custom bases?',
    answer:
      'Yes. Our R&D lab routinely develops chickpea and sweet potato soft chew matrices, hydrolyzed or plant-based palatants, petroleum-free cat hairball pastes, xylitol-free dental gels, and low-static feline sprinkle capsules.',
  },
  {
    question: 'How do you protect heat-sensitive probiotics and marine omega-3s?',
    answer:
      'Soft chews are cold-extruded below 38°C with controlled water activity (Aw < 0.60), probiotic capsules can use acid-resistant enteric HPMC shells, and liquid salmon or krill oils are nitrogen-flushed with peroxide value (PV) verification.',
  },
  {
    question: 'Should we start with custom OEM or validate with private label first?',
    answer:
      'If you already have validated sales data or a differentiated active mechanism, custom OEM builds an exclusive asset immediately. Many new brands validate demand with a 500-unit private label pilot first, then commission a custom OEM version of their winning SKU.',
  },
]

export default async function CustomFormulationPage() {
  const [pets, effects, ingredients, forms] = await Promise.all([
    getPets(),
    getEffects(),
    getIngredients(),
    getDosageForms(),
  ])

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Custom Pet Supplement Formulation & OEM/ODM R&D',
    provider: {
      '@type': 'Organization',
      name: 'NovaPet Nutra',
      url: SITE_URL,
    },
    serviceType: 'Pet Supplement Contract Manufacturing & Custom Formulation',
    areaServed: ['US', 'EU', 'GB', 'AU', 'CA'],
    url: `${SITE_URL}/custom-formulation`,
    image: RD_LAB_IMG,
    description:
      'NDA-protected custom pet supplement formulation across soft chews, capsules, meal topper powders, liquid drops, and nutritional pastes for dogs, cats, and small pets.',
  }

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={buildFaqJsonLd(CUSTOM_FAQS)} />

      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs
              light
              items={[
                { name: 'Home', href: '/' },
                { name: 'Custom Formulation', href: '/custom-formulation' },
              ]}
            />
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
              Custom Pet Supplement <span className="text-brand-goldText">Formulation Matrix</span>
            </h1>
            <p className="text-sm sm:text-base text-white/85 mt-3 max-w-2xl leading-relaxed">
              Build proprietary, NDA-protected pet supplements with our in-house R&amp;D chemists—combining
              species-specific toxicology screening, natural palatability engineering, and cGMP scale-up across
              5 dosage forms.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="px-5 py-2.5 rounded-full bg-brand-gold hover:bg-brand-goldHover text-brand-ink text-xs font-extrabold transition-colors"
              >
                Start NDA Formulation Brief →
              </Link>
              <Link
                href="/insights/private-label-vs-custom-oem-pet-supplements"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors"
              >
                Compare Private Label vs. Custom OEM
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/20 shadow-xl">
              <Image
                src={RD_LAB_IMG}
                alt="NovaPet Nutra formulation chemist weighing custom pet supplement botanical powders and soft chew bench samples"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dimension 1: By Pet Species */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">DIMENSION 1</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">Formulate by Pet Species</h2>
          </div>
          <Link href="/custom-formulation/by-pet" className="text-xs font-extrabold text-amber-800">
            All Species →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pets.map((pet) => (
            <Link
              key={pet.slug}
              href={`/custom-formulation/by-pet/${pet.slug}`}
              className="soft-card rounded-2xl p-5 flex items-center gap-4"
            >
              <div
                className="w-20 h-20 rounded-xl flex items-end justify-center shrink-0"
                style={{ backgroundColor: pet.pastelBg }}
              >
                <SpeciesCartoonSvg species={pet.slug} className="w-16 h-16" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-brand-ink">{pet.name}</h3>
                <p className="text-xs text-brand-muted mt-1">{pet.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dimension 2: 16 Pet Health Effects */}
      <section className="py-14 bg-brand-creamDeep border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">DIMENSION 2</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
                16 Pet-Specific Health Effects
              </h2>
            </div>
            <Link href="/custom-formulation/effects" className="text-xs font-extrabold text-amber-800">
              View All 16 →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {effects.map((eff) => (
              <Link
                key={eff.slug}
                href={`/custom-formulation/effects/${eff.slug}`}
                className="bg-white rounded-2xl border border-brand-border p-4 hover:border-brand-gold transition-colors"
              >
                <h3 className="font-extrabold text-sm text-brand-ink">{eff.name}</h3>
                <p className="text-xs text-brand-muted mt-1 line-clamp-2">{eff.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dimension 3: 8 Ingredient Categories */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">DIMENSION 3</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              8 Core Ingredient Categories
            </h2>
          </div>
          <Link href="/custom-formulation/ingredients" className="text-xs font-extrabold text-amber-800">
            All Ingredients →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ingredients.map((ing) => (
            <Link
              key={ing.slug}
              href={`/custom-formulation/ingredients/${ing.slug}`}
              className="soft-card rounded-2xl p-5 space-y-2"
            >
              <h3 className="font-extrabold text-sm text-brand-ink">{ing.name}</h3>
              <p className="text-xs text-brand-muted leading-relaxed">{ing.description}</p>
              <div className="text-[11px] font-bold text-amber-800 inline-flex items-center gap-1 pt-1">
                <span>Explore actives</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>

        {/* Custom OEM Milestones & IP Table */}
        <div className="mt-14 space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              MILESTONE-DRIVEN OEM R&amp;D
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              Custom Formulation Timeline, Deliverables &amp; IP Ownership
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-brand-creamDeep text-brand-ink font-extrabold">
                <tr>
                  <th className="px-4 py-3 border-b border-brand-border">R&amp;D Milestone</th>
                  <th className="px-4 py-3 border-b border-brand-border">Typical Window</th>
                  <th className="px-4 py-3 border-b border-brand-border">Concrete Deliverable</th>
                  <th className="px-4 py-3 border-b border-brand-border">IP &amp; Protection</th>
                </tr>
              </thead>
              <tbody>
                {CUSTOM_MILESTONES.map((m) => (
                  <tr key={m.stage} className="border-b border-brand-border/60 last:border-b-0">
                    <td className="px-4 py-3 font-extrabold text-brand-ink">{m.stage}</td>
                    <td className="px-4 py-3 font-semibold text-amber-900 whitespace-nowrap">{m.timeline}</td>
                    <td className="px-4 py-3 text-brand-muted">{m.deliverable}</td>
                    <td className="px-4 py-3 text-brand-muted">{m.ownership}</td>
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
              Read line-item OEM cost breakdown →
            </Link>
            <Link
              href="/insights/2026-pet-supplement-contract-manufacturing-whitepaper"
              className="text-brand-ink hover:text-amber-800"
            >
              2027 Pet Supplement Manufacturing Whitepaper →
            </Link>
          </div>
        </div>

        {/* Popular Cross-Combination Quick Links */}
        <div className="mt-12 bg-white rounded-3xl border border-brand-border p-6 sm:p-8">
          <h3 className="font-extrabold text-lg text-brand-ink mb-4">
            Popular Species × Dosage Form × Effect Blueprints
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              { href: '/custom-formulation/dogs/chewable-tablet/joint-health', label: 'Dogs · Chewable Tablets · Joint Health' },
              { href: '/custom-formulation/dogs/chewable-tablet/gut-health', label: 'Dogs · Chewable Tablets · Gut Health' },
              { href: '/custom-formulation/cats/paste/hairball-control', label: 'Cats · Pastes · Hairball Control' },
              { href: '/custom-formulation/cats/capsule/gut-health', label: 'Cats · Capsules · Gut Health' },
              { href: '/custom-formulation/dogs/drops/skin-coat', label: 'Dogs · Drops · Skin & Coat' },
              { href: '/custom-formulation/small-pets/powder/immune-support', label: 'Small Pets · Powders · Immune Support' },
            ].map((combo) => (
              <Link
                key={combo.href}
                href={combo.href}
                className="px-3.5 py-2 rounded-full bg-brand-cream border border-brand-border hover:border-brand-gold text-xs font-bold text-brand-ink transition-colors"
              >
                {combo.label} →
              </Link>
            ))}
          </div>
          <div className="mt-4 text-xs text-brand-muted">
            Covering {pets.length} species × {forms.length} dosage forms × {effects.length} health effects ={' '}
            <strong>{pets.length * forms.length * effects.length}</strong> structured OEM blueprints.
          </div>
        </div>
      </section>

      <QualityTrio />
      <FAQAccordion faqs={CUSTOM_FAQS} title="Custom Pet Supplement Formulation FAQ" />
      <CTABanner />
    </>
  )
}
