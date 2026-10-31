'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

export interface FAQItem {
  question: string
  answer: string
}

interface FAQSectionProps {
  items: FAQItem[]
  title?: string
  className?: string
}

export function FAQSection({
  items,
  title = 'Frequently Asked Questions',
  className = '',
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!items || items.length === 0) return null

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={`mt-6 sm:mt-8 rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5 md:p-6 ${className}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="flex items-center gap-2 text-foreground">
        <HelpCircle className="size-4 sm:size-5 text-muted-foreground" />
        <h2 className="text-base font-bold tracking-tight sm:text-lg md:text-xl">{title}</h2>
      </div>

      <div className="mt-3 divide-y divide-border/40">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={idx} className="py-2.5 sm:py-3">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between text-left text-sm font-medium text-foreground/90 transition hover:text-foreground focus:outline-none"
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`size-4 text-muted-foreground transition-transform duration-200 shrink-0 ml-2 ${
                    isOpen ? 'rotate-180 text-foreground' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
