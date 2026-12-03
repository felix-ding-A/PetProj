import type { Metadata } from 'next'
import { ShieldCheck } from 'lucide-react'
import { getGalleryItems } from '@/lib/data'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner } from '@/components/sections/CommonSections'
import { FacilityGallery } from '@/components/sections/FacilityGallery'
import { CertificationsShowcase } from '@/components/sections/CertificationsShowcase'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Manufacturing Certifications & Lab Testing | NovaPet Nutra',
  description:
    'FDA-registered, cGMP-compliant and FSSC 22000-certified pet supplement manufacturing under ISO 9001 quality management, with lot COAs and optional ISO/IEC 17025 third-party testing.',
  alternates: { canonical: '/about-us/certifications' },
}

const CERTS = [
  {
    name: 'FDA-Registered Facility',
    detail: 'Registered animal feed & nutraceutical manufacturing facility maintaining current facility registration and inspection readiness. (Note: Dietary supplements are not "FDA approved".)',
  },
  {
    name: 'cGMP-Compliant Operations (Current Good Manufacturing Practice)',
    detail: 'End-to-end cGMP-compliant SOP governance for raw material quarantine, batch records, allergen sanitation, calibration, and finished-goods retention samples.',
  },
  {
    name: 'ISO 9001 & FSSC 22000 Food Safety Systems',
    detail: 'Internationally recognized quality management (ISO 9001:2015) and FSSC 22000 food-safety management across partner manufacturing lines covering biological, chemical, and physical critical control points.',
  },
  {
    name: 'Lot COAs & Optional ISO/IEC 17025 Third-Party Lab Testing',
    detail: 'Every finished batch is released with a full lot Certificate of Analysis (COA) covering active specifications, heavy metals (Pb, As, Cd, Hg), Salmonella, E. coli, yeast, and mold—with independent ISO/IEC 17025 third-party lab verification available upon request.',
  },
]

export default async function CertificationsPage() {
  const [certDocs, labPhotos] = await Promise.all([
    getGalleryItems({ categories: ['certification'] }),
    getGalleryItems({ categories: ['lab'] }),
  ])

  return (
    <>
      <section className="hero-studio-bg text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: 'Home', href: '/' },
              { name: 'About Us', href: '/about-us' },
              { name: 'Certifications', href: '/about-us/certifications' },
            ]}
          />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Certifications &amp; <span className="text-brand-goldText">Quality Credentials</span>
          </h1>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {CERTS.map((c) => (
          <div key={c.name} className="soft-card rounded-3xl p-7 space-y-3">
            <ShieldCheck className="w-6 h-6 text-amber-800" />
            <h2 className="text-lg font-extrabold text-brand-ink">{c.name}</h2>
            <p className="text-sm text-brand-muted leading-relaxed">{c.detail}</p>
          </div>
        ))}
      </section>

      <CertificationsShowcase items={certDocs} />

      <FacilityGallery
        items={labPhotos}
        title="QC Laboratory & Audit Checkpoints"
        subtitle="In-house cleanroom compliance checkpoints and ISO/IEC 17025 lab release workflows."
      />

      <CTABanner />
    </>
  )
}

