import React from 'react'
import type { DosageShortSlug } from '@/lib/data/types'

/**
 * NovaPet Nutra Brand Logo
 * Matches user's brand identity:
 * - Rounded square amber/gold gradient emblem with white infinite/cat-paw monoline loop & top dot
 * - "Nova Pet Nutra" with "Nova" in White/Ink, "Pet" in Amber-Yellow, "Nutra" in Warm Amber-Gold
 * - "PRIVATE LABEL PET NUTRITION" subline with gradient accent bars
 */
export function NovaPetNutraLogo({
  variant = 'horizontal',
  className = '',
  light = true,
}: {
  variant?: 'horizontal' | 'icon' | 'stacked'
  className?: string
  light?: boolean
}) {
  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 128 128"
        className={className || 'w-9 h-9'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="NovaPet Nutra Emblem"
      >
        <defs>
          <linearGradient id="npEmblemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="35%" stopColor="#EA580C" />
            <stop offset="70%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
          <radialGradient id="npEmblemGlow" cx="45%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Squircle Badge Base */}
        <rect x="8" y="8" width="112" height="112" rx="32" fill="url(#npEmblemGrad)" />
        {/* Soft Glass Rim Highlight */}
        <rect
          x="9"
          y="9"
          width="110"
          height="110"
          rx="31"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
        <ellipse cx="64" cy="38" rx="46" ry="24" fill="url(#npEmblemGlow)" />

        {/* Outer White Open Enclosure Arc */}
        <path
          d="M 28 42 A 42 42 0 1 0 100 42"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Monoline Infinite Loop / Cat & Dog Contour */}
        <path
          d="M 38 72 C 38 52, 54 44, 64 62 C 74 80, 90 72, 90 52 C 90 38, 76 34, 64 52 C 52 70, 38 88, 38 72 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Floating Nova Star & Nutrition Essence Dot */}
        <circle cx="64" cy="27" r="6" fill="#FFFFFF" />
      </svg>
    )
  }

  return (
    <div
      className={`inline-flex items-center gap-3 select-none font-logo ${className}`}
      style={{ fontFamily: 'var(--font-logo-jakarta), ui-sans-serif, system-ui, sans-serif' }}
    >
      {/* Icon Badge */}
      <svg
        viewBox="0 0 128 128"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="npEmblemGradH" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="35%" stopColor="#EA580C" />
            <stop offset="70%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
          <radialGradient id="npEmblemGlowH" cx="45%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="8" y="8" width="112" height="112" rx="32" fill="url(#npEmblemGradH)" />
        <rect
          x="9"
          y="9"
          width="110"
          height="110"
          rx="31"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
        <ellipse cx="64" cy="38" rx="46" ry="24" fill="url(#npEmblemGlowH)" />

        <path
          d="M 28 42 A 42 42 0 1 0 100 42"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 38 72 C 38 52, 54 44, 64 62 C 74 80, 90 72, 90 52 C 90 38, 76 34, 64 52 C 52 70, 38 88, 38 72 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="64" cy="27" r="6" fill="#FFFFFF" />
      </svg>

      {/* Typography with Subline & Accent Bars */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline tracking-tight font-extrabold text-lg sm:text-xl leading-none">
          <span className={light ? 'text-white' : 'text-brand-ink'}>Nova</span>
          <span className="text-brand-gold ml-1">Pet</span>
          <span className="text-[#F59E0B] ml-1">Nutra</span>
        </div>
        <div
          className={`text-[9px] sm:text-[10px] font-bold tracking-[0.18em] uppercase mt-1 leading-none ${
            light ? 'text-white/70' : 'text-brand-muted'
          }`}
        >
          PRIVATE LABEL PET NUTRITION
        </div>
        {/* Dual Accent Bars */}
        <div className="flex items-center gap-1 mt-1">
          <span className="h-0.5 w-7 rounded-full bg-linear-to-r from-amber-400 to-amber-600" />
          <span className="h-0.5 w-2 rounded-full bg-amber-600/70" />
        </div>
      </div>
    </div>
  )
}

/** Legacy helper alias for backwards compatibility */
export function PawLogoSvg({ className }: { className?: string }) {
  return <NovaPetNutraLogo variant="icon" className={className} />
}

export function BoneAccentSvg({ className = 'w-9 h-9 text-white drop-shadow' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 24" fill="currentColor" aria-hidden="true">
      <path d="M9 5a4.5 4.5 0 0 0-3.5 7.3A4.5 4.5 0 1 0 11.8 17h24.4a4.5 4.5 0 1 0 6.3-4.7A4.5 4.5 0 1 0 36.2 7H11.8A4.5 4.5 0 0 0 9 5z" />
    </svg>
  )
}

export function BiscuitMascotSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 440"
      className={`${className} drop-shadow-[0_24px_32px_rgba(45,32,10,0.35)]`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NovaPet Nutra Formulation Mascot"
    >
      <defs>
        <radialGradient id="furDark" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#3F424A" />
          <stop offset="55%" stopColor="#22242A" />
          <stop offset="100%" stopColor="#121317" />
        </radialGradient>
        <radialGradient id="furWhite" cx="45%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F1EFEA" />
          <stop offset="100%" stopColor="#D6D1C7" />
        </radialGradient>
        <linearGradient id="collarBlue" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id="tongueGrad" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="100%" stopColor="#E11D48" />
        </radialGradient>
      </defs>

      <ellipse cx="215" cy="415" rx="135" ry="16" fill="rgba(45, 32, 10, 0.35)" />
      <path d="M120 355C72 345 64 295 95 278C115 268 135 295 142 335Z" fill="url(#furDark)" />
      <path d="M84 315C74 302 78 286 92 280C102 288 102 305 84 315Z" fill="url(#furWhite)" />
      <rect x="122" y="315" width="44" height="90" rx="22" fill="url(#furDark)" />
      <rect x="264" y="315" width="44" height="90" rx="22" fill="url(#furDark)" />
      <path
        d="M135 215C135 170 295 170 295 215L308 365C308 392 275 405 215 405C155 405 122 392 122 365L135 215Z"
        fill="url(#furDark)"
      />
      <path
        d="M168 205C168 205 156 290 176 345C192 382 238 382 254 345C274 290 262 205 262 205H168Z"
        fill="url(#furWhite)"
      />
      <rect x="155" y="265" width="42" height="135" rx="21" fill="url(#furDark)" />
      <rect x="233" y="265" width="42" height="135" rx="21" fill="url(#furDark)" />
      <ellipse cx="176" cy="398" rx="25" ry="14" fill="url(#furWhite)" />
      <ellipse cx="254" cy="398" rx="25" ry="14" fill="url(#furWhite)" />
      <path
        d="M148 196C185 214 245 214 282 196L286 218C245 236 185 236 144 218L148 196Z"
        fill="url(#collarBlue)"
      />
      <circle cx="215" cy="228" r="5" stroke="#E2E8F0" strokeWidth="2.5" />
      <rect x="195" y="233" width="40" height="14" rx="7" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <text
        x="215"
        y="242.5"
        textAnchor="middle"
        fill="#334155"
        fontWeight="800"
        fontSize="6"
      >
        NOVAPET
      </text>
      <path d="M142 82C112 72 95 96 104 128C110 148 128 145 144 124Z" fill="url(#furDark)" />
      <path d="M288 82C318 72 335 96 326 128C320 148 302 145 286 124Z" fill="url(#furDark)" />
      <rect x="134" y="64" width="162" height="142" rx="68" fill="url(#furDark)" />
      <path
        d="M215 66C206 66 202 98 196 118C172 124 156 144 162 172C168 196 262 196 268 172C274 144 258 124 234 118C228 98 224 66 215 66Z"
        fill="url(#furWhite)"
      />
      <circle cx="182" cy="116" r="13" fill="#FFFFFF" />
      <circle cx="184" cy="116" r="8.5" fill="#451A03" />
      <circle cx="184" cy="116" r="4.5" fill="#090D16" />
      <circle cx="181" cy="112" r="3" fill="#FFFFFF" />
      <circle cx="248" cy="116" r="13" fill="#FFFFFF" />
      <circle cx="246" cy="116" r="8.5" fill="#451A03" />
      <circle cx="246" cy="116" r="4.5" fill="#090D16" />
      <circle cx="243" cy="112" r="3" fill="#FFFFFF" />
      <path d="M180 156C195 174 235 174 250 156C246 184 184 184 180 156Z" fill="#4C0519" />
      <path d="M203 164C203 164 201 194 215 196C229 194 227 164 227 164Z" fill="url(#tongueGrad)" />
      <ellipse cx="215" cy="142" rx="16" ry="11" fill="#291D18" />
      <ellipse cx="210" cy="139" rx="5" ry="2.5" fill="rgba(255,255,255,0.45)" />
    </svg>
  )
}

const SPECIES_IMAGE_META: Record<'dogs' | 'cats' | 'small-pets', { src: string; alt: string }> = {
  dogs: {
    src: '/images/species/dogs.webp',
    alt: 'Dog Supplement Formulas',
  },
  cats: {
    src: '/images/species/cats.webp',
    alt: 'Cat Supplement Formulas',
  },
  'small-pets': {
    src: '/images/species/small-pets.webp',
    alt: 'Small Pets & Equine Supplement Formulas',
  },
}

export function SpeciesCartoonSvg({
  species,
  className = 'w-24 h-24',
}: {
  species: 'dogs' | 'cats' | 'small-pets'
  className?: string
}) {
  const img = SPECIES_IMAGE_META[species] ?? SPECIES_IMAGE_META['small-pets']
  return (
    <img
      src={img.src}
      alt={img.alt}
      loading="lazy"
      decoding="async"
      className={`object-contain drop-shadow-sm select-none ${className}`}
    />
  )
}

const DOSAGE_IMAGE_META: Record<DosageShortSlug, { src: string; alt: string }> = {
  'chewable-tablet': {
    src: '/images/dosage-forms/chewable-tablet.webp',
    alt: 'Chewable Tablets & Soft Chews',
  },
  capsule: {
    src: '/images/dosage-forms/capsule.webp',
    alt: 'Pet Capsules',
  },
  powder: {
    src: '/images/dosage-forms/powder.webp',
    alt: 'Meal Toppers & Powders',
  },
  drops: {
    src: '/images/dosage-forms/drops.webp',
    alt: 'Liquid Drops & Oils',
  },
  paste: {
    src: '/images/dosage-forms/paste.webp',
    alt: 'Nutritional Pastes & Gels',
  },
}

export function DosageCartoonSvg({
  form,
  className = 'w-24 h-24',
}: {
  form: DosageShortSlug | 'custom'
  className?: string
}) {
  if (form !== 'custom' && form in DOSAGE_IMAGE_META) {
    const img = DOSAGE_IMAGE_META[form]
    return (
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        decoding="async"
        className={`object-contain drop-shadow-sm select-none ${className}`}
      />
    )
  }

  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <path
        d="M48 26H72M52 26V46L36 84C34 90 38 96 45 96H75C82 96 86 90 84 84L68 46V26"
        fill="#FFFFFF"
        stroke="#1E1B16"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M41 72H79L83 84C84 88 81 92 76 92H44C39 92 36 88 37 84L41 72Z" fill="#F5C443" />
      <circle cx="56" cy="81" r="2.5" fill="#FFFFFF" />
      <circle cx="65" cy="78" r="2" fill="#FFFFFF" />
    </svg>
  )
}
