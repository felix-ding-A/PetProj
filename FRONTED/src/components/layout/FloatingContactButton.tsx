'use client'

import { useEffect, useState } from 'react'
import { ArrowUp, X } from 'lucide-react'
import { COMPANY } from '@/lib/company'

type WhatsAppContact = {
  name: string
  role: string
  phoneDisplay: string
  whatsappDigits: string
}

const WHATSAPP_CONTACTS: WhatsAppContact[] = [
  {
    name: 'Skylar',
    role: 'Sales Manager',
    phoneDisplay: COMPANY.whatsappDisplay,
    whatsappDigits: COMPANY.whatsappDigits,
  },
]

export function FloatingContactButton() {
  const [open, setOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const defaultMessage =
    'Hi Skylar, I would like to inquire about private label / OEM pet supplement manufacturing at NovaPet Nutra.'

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Back to top"
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-brand-ink/90 hover:bg-brand-ink text-brand-goldText border border-white/15 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setOpen(true)}
          title="WhatsApp Contact"
          aria-label="Open WhatsApp Contact modal"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1FB859] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-105 cursor-pointer"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
          </svg>
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-contact-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-[540px] rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp Contact modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#EDF3EF] hover:bg-[#DCE7DF] text-[#355242] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            {/* Header */}
            <h2
              id="wa-contact-title"
              className="font-sans text-2xl sm:text-[28px] font-extrabold text-[#145A32] tracking-tight leading-tight pr-10"
              style={{ fontFamily: 'var(--font-sans-body), ui-sans-serif, system-ui, sans-serif' }}
            >
              WhatsApp Contact
            </h2>
            <p className="text-sm text-[#6B7280] mt-2">
              Choose a contact to start a conversation.
            </p>

            {/* Contact Cards */}
            <div className="mt-6 space-y-3.5">
              {WHATSAPP_CONTACTS.map((contact) => {
                const waUrl = `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(
                  defaultMessage
                )}`
                return (
                  <div
                    key={contact.whatsappDigits}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#CBEAD5] hover:border-[#8AD6A5] bg-white px-5 py-4 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-[#EAF4EC] text-[#145A32] flex items-center justify-center shrink-0">
                        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-4.08 0-7.5 2.08-7.5 4.5v.75a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-.75c0-2.42-3.42-4.5-7.5-4.5Z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-lg font-bold text-[#1F2937] leading-tight">
                          {contact.name}
                        </div>
                        <div className="text-xs font-semibold text-[#1B6E41] mt-0.5">
                          {contact.role}
                        </div>
                        <div className="text-sm text-[#6B7280] mt-0.5">
                          {contact.phoneDisplay}
                        </div>
                      </div>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[#20C95A] hover:bg-[#19B34E] text-white font-bold text-sm px-6 py-2.5 shadow-sm transition-colors shrink-0"
                    >
                      WhatsApp
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
