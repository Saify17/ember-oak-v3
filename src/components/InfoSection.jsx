import { RESTAURANT, PHONE_DISPLAY, PHONE_TEL, formatUsd, isOpenNow, hoursTodayLabel } from '../lib/config.js'
import Reveal from './Reveal.jsx'

export default function InfoSection({ t, lang }) {
  const open = isOpenNow()
  return (
    <section id="visit" className="scroll-mt-20 bg-cream-dark/60">
      <div className="mx-auto max-w-6xl px-3 py-12">
        <Reveal>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t.visitTitle}</h2>
        </Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Reveal>
            <div className="lift-3d h-full rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <h3 className="font-display text-xl font-bold">{t.hoursTitle}</h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-stone-600">{t.hoursWeekday}</dt>
                  <dd className="font-bold">{t.hoursWeekdayTime}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-stone-600">{t.hoursWeekend}</dt>
                  <dd className="font-bold">{t.hoursWeekendTime}</dd>
                </div>
              </dl>
              <p
                className={`mt-3 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${
                  open ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${open ? 'animate-open-dot bg-green-500' : 'bg-red-500'}`} />
                {open ? t.openNow : t.closedNow} · {hoursTodayLabel()}
              </p>
              <p className="mt-3 text-sm text-stone-600">
                {t.callNow}:{' '}
                <a href={PHONE_TEL} className="font-bold text-ember-700">
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="lift-3d h-full rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <h3 className="font-display text-xl font-bold">{t.locationTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                {RESTAURANT.address}
              </p>
              <p className="mt-2 text-sm text-stone-500">
                {lang === 'es'
                  ? 'En South Congress, entre Annie y James — estacionamiento detrás del local.'
                  : 'On South Congress, between Annie and James — parking behind the building.'}
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=1200+S+Congress+Ave+Austin+TX+78704"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-coal-900 px-4 py-2 text-sm font-bold text-white transition hover:scale-105 active:scale-95"
              >
                {lang === 'en' ? 'Get Directions →' : 'Cómo Llegar →'}
              </a>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="lift-3d h-full rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <h3 className="font-display text-xl font-bold">{t.deliveryTitle}</h3>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                <li>✓ {t.minOrder}</li>
                <li>✓ {t.deliveryFeeLine}</li>
                <li>✓ {t.deliveryTimeLine}</li>
                <li>✓ {t.paymentLine}</li>
              </ul>
              <p className="mt-3 text-sm font-bold text-stone-600">{t.areasLabel}:</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {RESTAURANT.deliveryAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-stone-600 ring-1 ring-stone-200 transition hover:bg-ember-50 hover:text-ember-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-stone-500">
                {lang === 'es'
                  ? '¿Fuera de la zona? Llámanos — a veces podemos llegar más lejos.'
                  : 'Outside the zone? Call us — sometimes we can go further.'}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
