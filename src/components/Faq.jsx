import { useState } from 'react'
import { FAQS } from '../data/menu.js'
import Reveal from './Reveal.jsx'

export default function Faq({ t, lang }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-3 py-12">
      <Reveal>
        <h2 className="text-center font-display text-3xl font-bold md:text-4xl">{t.faqTitle}</h2>
      </Reveal>
      <div className="mt-6 space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i
          return (
            <Reveal key={f.q.en} delay={i * 60}>
              <div
                className={`overflow-hidden rounded-2xl bg-white ring-1 transition ${
                  isOpen ? 'shadow-lg ring-ember-500/40' : 'shadow-sm ring-stone-200'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-bold md:text-lg">
                    {f.q[lang]}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-bold transition duration-300 ${
                      isOpen ? 'rotate-45 bg-ember-600 text-white' : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-stone-600">
                      {f.a[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
