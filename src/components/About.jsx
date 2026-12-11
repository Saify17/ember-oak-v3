import { useEffect, useRef, useState } from 'react'
import { ABOUT_IMG } from '../data/menu.js'
import { RESTAURANT } from '../lib/config.js'
import Reveal from './Reveal.jsx'

function Counter({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()
        const start = performance.now()
        const dur = 1400
        function tick(now) {
          const p = Math.min((now - start) / dur, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setVal(to * eased)
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [to])

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default function About({ t, lang }) {
  const stats = [
    { value: 10, suffix: '', label: t.statYears },
    { value: 20, suffix: '', label: t.statDishes },
    { value: 2400, suffix: '+', label: t.statGuests },
    { value: 4.8, decimals: 1, suffix: '★', label: t.statRating },
  ]
  const points = [t.aboutPoint1, t.aboutPoint2, t.aboutPoint3]
  return (
    <section id="about" className="scroll-mt-20 bg-coal-900 py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-3">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* S1 — feathered pitmaster portrait: no frame, no shape, the
              photo's edges fade softly into the coal background. */}
          <Reveal>
            <div className="relative mx-auto max-w-md md:max-w-none">
              <img
                src={ABOUT_IMG}
                alt={lang === 'es' ? 'El pitmaster de Ember & Oak cuidando el ahumador' : 'Ember & Oak pitmaster tending the smoker'}
                className="about-feather w-full"
                loading="lazy"
              />
              <div className="absolute -bottom-2 left-4 rounded-2xl bg-gradient-to-r from-ember-600 to-ember-500 px-5 py-3 shadow-2xl shadow-black/50 md:left-8">
                <p className="font-display text-2xl font-bold leading-none">4 AM</p>
                <p className="mt-1 text-xs font-semibold text-white/90">
                  {lang === 'es'
                    ? 'El fuego se enciende cada día'
                    : 'The fire starts every day'}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-oak-400">
                {t.aboutEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl">
                {t.aboutTitle}
              </h2>
              <p className="mt-4 leading-relaxed text-white/80">{t.aboutText}</p>
              <ul className="mt-6 space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-3 font-semibold">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember-600 text-sm font-bold">
                      ✓
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-semibold text-white/85">
                ★ {RESTAURANT.rating} · {RESTAURANT.reviewCount.toLocaleString('en-US')}{' '}
                {t.reviewsLabel}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Stat row */}
        <Reveal delay={200}>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/[0.06] px-4 py-6 text-center ring-1 ring-white/10"
              >
                <p className="font-display text-3xl font-bold text-oak-400 md:text-4xl">
                  <Counter to={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
                </p>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-wide text-white/60">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
