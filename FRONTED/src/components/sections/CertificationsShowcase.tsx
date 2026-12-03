'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, X, ZoomIn } from 'lucide-react'
import type { GalleryItemData } from '@/lib/data/types'
import { COMPANY } from '@/lib/company'

export function CertificationsShowcase({
  items,
  compact = false,
}: {
  items: GalleryItemData[]
  compact?: boolean
}) {
  const [active, setActive] = useState<GalleryItemData | null>(null)

  useEffect(() => {
    if (!active) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])

  if (!items || items.length === 0) return null

  return (
    <>
      <section className={compact ? 'py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' : 'py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              VERIFIED QUALITY &amp; REGULATORY CREDENTIALS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight mt-1">
              Official Facility Registrations &amp; Certifications
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1.5 leading-relaxed">
              Verified documentation issued to <strong>{COMPANY.legalName}</strong> (D-U-N-S® {COMPANY.duns}).
              Click any certificate below to inspect full details.
            </p>
          </div>
          {compact && (
            <Link
              href="/about-us/certifications"
              className="text-xs font-extrabold text-amber-800 hover:text-brand-ink inline-flex items-center gap-1 self-start md:self-auto"
            >
              <span>View all compliance credentials</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            items.length === 1
              ? 'max-w-2xl'
              : items.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {items.map((cert) => (
            <div
              key={cert.id}
              className="soft-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center bg-white"
            >
              <button
                type="button"
                onClick={() => setActive(cert)}
                onContextMenu={(e) => e.preventDefault()}
                aria-label={`Inspect ${cert.title}`}
                className="group relative w-full sm:w-44 aspect-[3/4] rounded-2xl bg-brand-cream border border-brand-border p-2.5 flex items-center justify-center shrink-0 overflow-hidden cursor-zoom-in"
              >
                <Image
                  src={cert.imageUrl}
                  alt={cert.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 180px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03] select-none"
                  draggable={false}
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-ink/80 text-white text-[10px] font-bold backdrop-blur-sm opacity-90 group-hover:bg-brand-ink transition-colors">
                  <ZoomIn className="w-3 h-3 text-brand-goldText" />
                  <span>Inspect</span>
                </span>
              </button>

              <div className="flex-1 space-y-2.5 text-left min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-creamDeep text-amber-900 text-[10px] font-extrabold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-800" />
                  <span>Verified Document</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-brand-ink leading-snug">
                  {cert.title}
                </h3>
                {cert.caption && (
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {cert.caption}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setActive(cert)}
                  className="pt-1 text-xs font-extrabold text-amber-800 hover:text-brand-ink inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>View full certificate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
            className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-brand-border bg-brand-cream">
              <div>
                <div className="font-extrabold text-sm sm:text-base text-brand-ink">{active.title}</div>
                {active.caption && (
                  <div className="text-[11px] text-brand-muted mt-0.5">{active.caption}</div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-full bg-white border border-brand-border hover:bg-brand-creamDeep flex items-center justify-center text-brand-ink shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative w-full h-[72vh] bg-brand-cream/60 p-4 sm:p-6 select-none">
              <Image
                src={active.imageUrl}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain p-4"
                draggable={false}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

