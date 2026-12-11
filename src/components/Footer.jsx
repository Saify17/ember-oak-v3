import { HERO_BG } from '../data/menu.js'
import { RESTAURANT, PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY } from '../lib/config.js'

export default function Footer({ t, lang, onOrderWhatsApp }) {
  return (
    // F3 — over fire photo, dark scrim (no gold CTA band)
    <footer className="relative overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/75" />
      <div className="relative mx-auto max-w-6xl px-3 pb-4 pt-12">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 font-display text-2xl font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-ember-500 to-oak-500 text-base">
                🔥
              </span>
              {RESTAURANT.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              {lang === 'es' ? RESTAURANT.taglineEs : RESTAURANT.tagline}
            </p>
            <p className="mt-3 text-sm text-white/75">{RESTAURANT.address}</p>
            <p className="mt-1.5 text-sm">
              <a href={PHONE_TEL} className="font-bold text-oak-400 hover:text-oak-500">
                {PHONE_DISPLAY}
              </a>{' '}
              ·{' '}
              <a href={`mailto:${EMAIL_DISPLAY}`} className="font-bold text-oak-400 hover:text-oak-500">
                {EMAIL_DISPLAY}
              </a>
            </p>
            <p className="mt-2.5 text-sm text-white/75">{t.hoursWeekday}: 11 AM – 10 PM</p>
            <p className="text-sm text-white/75">{t.hoursWeekend}: 11 AM – 11 PM</p>
            <button
              onClick={onOrderWhatsApp}
              className="mt-5 rounded-full bg-gradient-to-r from-ember-600 to-oak-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 active:scale-95"
            >
              {t.orderWhatsApp} →
            </button>
          </div>
          <nav className="flex flex-col gap-2.5 text-sm font-semibold text-white/75">
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">
              {t.navMenu}
            </p>
            <a href="#menu" className="transition hover:text-oak-400">{t.navMenu}</a>
            <a href="#deals" className="transition hover:text-oak-400">{t.navDeals}</a>
            <a href="#gallery" className="transition hover:text-oak-400">{t.navGallery}</a>
            <a href="#reserve" className="transition hover:text-oak-400">{t.navReserve}</a>
          </nav>
          <nav className="flex flex-col gap-2.5 text-sm font-semibold text-white/75">
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">
              {t.navVisit}
            </p>
            <a href="#reviews" className="transition hover:text-oak-400">{t.navReviews}</a>
            <a href="#faq" className="transition hover:text-oak-400">{t.navFaq}</a>
            <a href="#visit" className="transition hover:text-oak-400">{t.navVisit}</a>
            <a href="#contact" className="transition hover:text-oak-400">{t.navContact}</a>
          </nav>
        </div>
        <p className="mt-9 border-t border-white/15 py-4 text-xs leading-relaxed text-white/60">
          {t.footerNote}
        </p>
      </div>
    </footer>
  )
}
