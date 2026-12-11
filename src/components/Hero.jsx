import { useEffect, useRef, useState } from 'react'
import { RESTAURANT, PHONE_TEL, PHONE_DISPLAY, formatUsd, isOpenNow, hoursTodayLabel } from '../lib/config.js'

// H1 — coal classic. The plate PNG is served from public/ at a stable URL
// (see index.html preload) so the browser can fetch it before first paint.
const HERO_SRC = `${import.meta.env.BASE_URL}hero-plate.png`

export default function Hero({ t, lang, onOrderWhatsApp }) {
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef(null)
  const open = isOpenNow()

  // Subtle parallax on the decorative layers (rAF-throttled).
  useEffect(() => {
    let ticking = false
    function onScroll() {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        if (sectionRef.current) {
          const rect = sectionRef.current.getBoundingClientRect()
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            setScrollY(-rect.top)
          }
        }
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="top" ref={sectionRef} className="relative overflow-hidden bg-coal-900 text-white">
      {/* Warm ember glow, top-left and bottom-right — no photo background */}
      <div
        aria-hidden="true"
        className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-ember-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-oak-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-3 pb-14 pt-20 md:pt-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-oak-400 ring-1 ring-white/15">
              <span className="text-sm">🔥</span> {t.heroBadge}
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.08] md:text-[3.4rem]">
              {lang === 'en' ? (
                <>
                  Real Texas BBQ,
                  <br />
                  <span className="bg-gradient-to-r from-ember-400 via-oak-400 to-ember-500 bg-clip-text text-transparent">
                    smoked low &amp; slow
                  </span>{' '}
                  over oak.
                </>
              ) : (
                <>
                  Auténtica barbacoa de Texas,
                  <br />
                  <span className="bg-gradient-to-r from-ember-400 via-oak-400 to-ember-500 bg-clip-text text-transparent">
                    ahumada lenta
                  </span>{' '}
                  sobre roble.
                </>
              )}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85">
              {t.heroSub}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-white/10 px-3 py-1.5 font-semibold ring-1 ring-white/15">
                ★ {RESTAURANT.rating} · {RESTAURANT.reviewCount.toLocaleString('en-US')}{' '}
                {t.reviewsLabel}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold ring-1 ring-white/15 ${
                  open ? 'bg-green-500/15 text-green-300' : 'bg-white/10'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${open ? 'animate-open-dot bg-green-400' : 'bg-red-400'}`} />
                {open ? t.openNow : t.closedNow} · {hoursTodayLabel()}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={onOrderWhatsApp}
                className="rounded-full bg-gradient-to-r from-ember-600 to-oak-500 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-ember-600/40 transition duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-ember-600/50 active:scale-95"
              >
                {t.orderWhatsApp}
              </button>
              <a
                href="#reserve"
                className="rounded-full border-2 border-white/70 px-7 py-3.5 text-base font-bold transition duration-300 hover:scale-105 hover:bg-white/10 active:scale-95"
              >
                {t.bookTable}
              </a>
            </div>
          </div>

          {/* Hero visual — transparent plate PNG sitting directly on the
              dark hero: no arch, no ring, no shape outline. A soft drop
              shadow grounds it like a real plate on the table. */}
          <div className="scene-3d relative mx-auto w-full max-w-md md:max-w-none">
            <div
              aria-hidden="true"
              className="hero-blob absolute -inset-4 bg-gradient-to-br from-ember-500/40 via-oak-500/25 to-transparent blur-xl"
              style={{ transform: `translateY(${scrollY * 0.06}px)` }}
            />
            <div className="tilt-3d relative">
              <img
                src={HERO_SRC}
                alt={lang === 'es' ? 'Plato familiar de barbacoa de Ember & Oak' : 'Ember & Oak family meat plate'}
                className="w-full drop-shadow-[0_35px_45px_rgba(0,0,0,0.65)]"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Floating: pitmaster's pick card */}
            <div
              className="pop-layer animate-floaty absolute -bottom-5 -left-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-2xl shadow-black/40 md:-left-8"
              style={{ animationDelay: '0.6s' }}
            >
              <p className="text-[11px] font-bold uppercase tracking-wide text-ember-600">
                {t.chefSpecial}
              </p>
              <p className="font-display text-base font-bold leading-tight">
                {lang === 'es' ? 'Brisket Ahumado' : 'Smoked Brisket Plate'}
              </p>
              <p className="text-sm font-bold text-ember-700">{formatUsd(18.95)}</p>
            </div>

            {/* Floating: rating badge */}
            <div className="pop-layer animate-floaty-soft absolute -top-4 -right-2 rounded-2xl bg-white px-4 py-3 text-ink shadow-2xl shadow-black/40 md:-right-5">
              <p className="text-sm font-bold">
                ★ {RESTAURANT.rating} · {RESTAURANT.reviewCount.toLocaleString('en-US')}
              </p>
              <p className="text-xs font-semibold text-stone-500">{t.reviewsLabel}</p>
            </div>

            {/* Floating: call chip */}
            <a
              href={PHONE_TEL}
              className="pop-layer absolute bottom-20 -right-2 hidden rounded-full bg-coal-900/90 px-4 py-2.5 text-sm font-bold text-white shadow-xl ring-1 ring-white/20 backdrop-blur transition hover:scale-105 sm:block md:-right-4"
            >
              {t.callNow}: {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Trust bar */}
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-1.5 border-t border-white/15 pt-5 text-sm text-white/80 md:flex md:flex-wrap md:gap-x-8">
          <span>✓ {t.freeDelivery}</span>
          <span>✓ {t.payMethods}</span>
          <span>✓ {t.fastDelivery}</span>
          <span>✓ {RESTAURANT.address.split(',')[0]}</span>
        </div>
      </div>
    </section>
  )
}
