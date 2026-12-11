import { useState } from 'react'
import { RESTAURANT, isOpenNow } from '../lib/config.js'

const NAV = [
  ['#menu', 'navMenu'],
  ['#deals', 'navDeals'],
  ['#gallery', 'navGallery'],
  ['#reviews', 'navReviews'],
  ['#reserve', 'navReserve'],
  ['#visit', 'navVisit'],
]

export default function Header({ t, lang, onToggleLang, cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const open = isOpenNow()

  return (
    <header className="glass-dark sticky top-0 z-40 text-white shadow-lg shadow-black/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-ember-500 via-ember-600 to-oak-500 text-xl font-bold text-white shadow-lg shadow-ember-600/40 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            🔥
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-wide">
              {RESTAURANT.name}
            </span>
            <span className="hidden text-[11px] text-oak-400 sm:block">
              {lang === 'es' ? RESTAURANT.taglineEs : RESTAURANT.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
          {NAV.map(([href, key]) => (
            <a
              key={href}
              href={href}
              className="relative py-1 transition-colors hover:text-oak-400 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-gradient-to-r after:from-ember-500 after:to-oak-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {t[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold sm:inline-flex ${
              open ? 'bg-green-500/15 text-green-300' : 'bg-red-500/15 text-red-300'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${open ? 'animate-open-dot bg-green-400' : 'bg-red-400'}`}
            />
            {open ? t.openNow : t.closedNow}
          </span>
          <button
            onClick={onToggleLang}
            className="rounded-full border border-white/40 px-3 py-1.5 text-sm font-semibold transition hover:scale-105 hover:bg-white/10 active:scale-95"
            aria-label="Switch language"
          >
            {lang === 'en' ? 'Español' : 'English'}
          </button>
          <button
            onClick={onOpenCart}
            className="relative rounded-full bg-gradient-to-r from-ember-600 to-oak-500 px-3 py-2 text-sm font-bold text-white shadow-lg shadow-ember-600/30 transition hover:scale-105 hover:shadow-xl hover:shadow-ember-600/40 active:scale-95 sm:px-4"
          >
            <span className="sm:hidden">🛒</span>
            <span className="hidden sm:inline">{t.viewCart}</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -end-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-ember-700 shadow">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full border border-white/40 px-3 py-1.5 text-lg font-bold leading-none transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="animate-fade-slide border-t border-white/10 px-3 pb-4 pt-2 lg:hidden">
          <div className="grid gap-1">
            {NAV.map(([href, key]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-white/10"
              >
                {t[key]}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-full bg-gradient-to-r from-ember-600 to-oak-500 px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              {t.bookTable}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
