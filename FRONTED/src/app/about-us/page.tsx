import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner, QualityTrio } from '@/components/sections/CommonSections'
import { COMPANY } from '@/lib/company'

export const metadata: Metadata = {
  title: 'About NovaPet Nutra | Pet Supplement OEM/ODM Partner',
  description:
    'Meet the chemists, veterinary nutrition advisors, and manufacturing specialists behind NovaPet Nutra—dedicated exclusively to pet supplement brands.',
  alternates: { canonical: '/about-us' },
}

export default function AboutUsPage() {
  return (
    <>
      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: 'Home', href: '/' },
              { name: 'About Us', href: '/about-us' },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Dedicated exclusively to <span className="text-brand-goldText">pet nutrition brands</span>
              </h1>
              <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                <strong>NovaPet Nutra</strong> is the dedicated pet supplement contract manufacturing sub-brand of{' '}
                <strong>Ginkvora</strong> ({COMPANY.legalName}). Unlike human-supplement suppliers that treat pet
                lines as an afterthought, we build every palatability system, dosage format, and quality audit
                specifically for dogs, cats, and companion animals.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden aspect-video border-2 border-white/20 shadow-2xl">
                <Image
                  src="/images/facility/ginkvora-cgmp-factory.webp"
                  alt="Shaanxi Ginkvora Biotechnology Co., Ltd. manufacturing facility"
                  width={1400}
                  height={788}
                  unoptimized
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold text-white border border-white/15">
                  Ginkvora Campus · Xi&apos;an, China
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-brand-muted leading-relaxed">
        <h2 className="text-2xl font-extrabold text-brand-ink">Why Pet Brands Partner With Us</h2>
        <p>
          Launching a high-repeat pet supplement requires balancing two priorities: verified active
          potency and reliable daily palatability. Even a strong clinical joint or probiotic formula
          fails if pets refuse to eat it.
        </p>
        <p>
          Our R&amp;D lab pairs veterinary formulation chemists with structured acceptance testing
          alongside 500-unit pilot MOQs, helping emerging pet brands and established distributors
          scale with controlled inventory risk.
        </p>
        <div className="soft-card rounded-3xl p-6 space-y-2.5 bg-white">
          <h3 className="text-base font-extrabold text-brand-ink">Corporate &amp; Trade Verification</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-brand-muted block">Parent Company / Legal Entity</span>
              <strong className="text-brand-ink">Ginkvora · {COMPANY.legalName}</strong>
            </div>
            <div>
              <span className="text-brand-muted block">Pet Supplement Sub-Brand</span>
              <strong className="text-brand-ink">{COMPANY.brandName} (Dedicated Pet OEM/ODM)</strong>
            </div>
            <div>
              <span className="text-brand-muted block">D-U-N-S® Number</span>
              <strong className="text-brand-ink">{COMPANY.duns}</strong>
            </div>
            <div className="sm:col-span-2">
              <span className="text-brand-muted block">Headquarters Address</span>
              <strong className="text-brand-ink">{COMPANY.address.full}</strong>
            </div>
            <div>
              <span className="text-brand-muted block">B2B Email</span>
              <a href={`mailto:${COMPANY.email}`} className="font-bold text-amber-800 hover:underline">
                {COMPANY.email}
              </a>
            </div>
            <div>
              <span className="text-brand-muted block">WhatsApp Trade Desk</span>
              <a
                href={`https://wa.me/${COMPANY.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-amber-800 hover:underline"
              >
                {COMPANY.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-4">
          <Link href="/about-us/certifications" className="pill-gold-btn px-6 py-3 rounded-full text-xs font-extrabold">
            View Our Certifications →
          </Link>
          <Link
            href="/our-facility"
            className="px-6 py-3 rounded-full bg-white border border-brand-border text-xs font-extrabold text-brand-ink hover:border-brand-gold"
          >
            Tour Our Facility &amp; Capacity
          </Link>
        </div>
      </section>

      <QualityTrio />
      <CTABanner />
    </>
  )
}

