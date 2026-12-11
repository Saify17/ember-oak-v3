import { REVIEWS } from '../data/menu.js'
import { RESTAURANT } from '../lib/config.js'
import Reveal from './Reveal.jsx'

function initials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Reviews({ t, lang, onOrderWhatsApp }) {
  return (
    <section id="reviews" className="scroll-mt-20 bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-3">
        {/* R4 — ivory rows + big 4.8 stat */}
        <div className="grid gap-10 md:grid-cols-[280px_1fr]">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-700">
                {t.navReviews}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl">
                {t.reviewsTitle}
              </h2>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-6xl font-bold text-ember-700">
                  {RESTAURANT.rating}
                </span>
                <span className="text-2xl font-bold text-stone-500">/ 5</span>
              </p>
              <p className="mt-1 text-lg tracking-[3px] text-oak-500">★★★★★</p>
              <p className="mt-1 text-sm font-semibold text-stone-600">
                {RESTAURANT.reviewCount.toLocaleString('en-US')} {t.reviewsLabel}
              </p>
              <button
                onClick={onOrderWhatsApp}
                className="mt-6 rounded-full bg-gradient-to-r from-ember-600 to-oak-500 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-ember-600/30 transition duration-300 hover:scale-105 active:scale-95"
              >
                {t.orderWhatsApp}
              </button>
            </div>
          </Reveal>

          <div>
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <article className="flex gap-4 border-b border-stone-200 py-6 first:pt-0">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ember-600 text-base font-extrabold text-white">
                    {initials(r.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-bold">
                      {r.name}
                      <span className="rounded-full bg-oak-100 px-2.5 py-0.5 text-xs font-bold text-oak-600 ring-1 ring-oak-400/40">
                        {t.verifiedReview}
                      </span>
                    </p>
                    <p className="mt-1 text-sm tracking-[2px] text-oak-500">
                      {'★'.repeat(r.stars)}
                      {'☆'.repeat(5 - r.stars)}
                    </p>
                    <blockquote className="mt-2 leading-relaxed text-stone-700">
                      “{r.text[lang]}”
                    </blockquote>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
