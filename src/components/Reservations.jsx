import { useState } from 'react'
import { WHATSAPP_NUMBER } from '../lib/config.js'
import Reveal from './Reveal.jsx'

const RES_KEY = 'ember-oak-reservations-v1'

function loadReservations() {
  try {
    return JSON.parse(localStorage.getItem(RES_KEY) || '[]')
  } catch {
    return []
  }
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

const TIMES = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM',
  '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
]

export default function Reservations({ t, lang }) {
  const [date, setDate] = useState(todayStr())
  const [time, setTime] = useState('7:00 PM')
  const [party, setParty] = useState(2)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [done, setDone] = useState(null)

  function submit(e) {
    e.preventDefault()
    const ref = `EO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    const booking = { ref, date, time, party, name: name.trim(), phone: phone.trim() }
    const all = loadReservations()
    all.push(booking)
    try {
      localStorage.setItem(RES_KEY, JSON.stringify(all))
    } catch {
      // storage unavailable — confirmation still shows
    }
    setDone(booking)
  }

  function sendWhatsApp() {
    if (!done) return
    const msg =
      `${t.reserveGreeting}\n\n${t.reserveDate}: ${done.date}\n${t.reserveTime}: ${done.time}\n${t.reserveParty}: ${done.party} ${t.reserveGuests}\n${t.nameLabel}: ${done.name}\n${t.phoneLabel}: ${done.phone}\n${t.reserveRef}: ${done.ref}`
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
    )
  }

  return (
    <section id="reserve" className="scroll-mt-20 bg-coal-900 py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-3">
        {/* V1 — coal form: copy left, white form card right, no photo */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-oak-400">
                {lang === 'es' ? 'Reservar' : 'Reserve'}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl">
                {t.reserveTitle}
              </h2>
              <p className="mt-3 max-w-md leading-relaxed text-white/80">{t.reserveSub}</p>
              <ul className="mt-6 space-y-3">
                {[t.reservePoint1, t.reservePoint2, t.reservePoint3].map((p) => (
                  <li key={p} className="flex items-center gap-3 font-semibold">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember-600 text-sm font-bold">
                      ✓
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-black/40 md:p-7">
                {done ? (
                  <div className="animate-fade-slide text-center">
                    <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl">
                      ✓
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-bold">{t.reserveDoneTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {t.reserveDoneText}
                    </p>
                    <p className="mt-4 inline-block rounded-2xl bg-cream px-5 py-3 font-display text-2xl font-bold tracking-widest text-ember-700 ring-1 ring-stone-200">
                      {done.ref}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-stone-600">
                      {done.date} · {done.time} · {done.party} {t.reserveGuests} · {done.name}
                    </p>
                    <button
                      onClick={sendWhatsApp}
                      className="mt-5 w-full rounded-full bg-[#25d366] py-3 text-base font-bold text-white shadow-lg transition hover:scale-[1.02] active:scale-95"
                    >
                      {t.orderWhatsApp} — {t.reserveConfirm}
                    </button>
                    <button
                      onClick={() => setDone(null)}
                      className="mt-3 text-sm font-semibold text-stone-500 underline"
                    >
                      {lang === 'es' ? 'Hacer otra reserva' : 'Make another reservation'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit}>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="block">
                        <span className="mb-1 block text-xs font-bold text-stone-500">
                          {t.reserveDate}
                        </span>
                        <input
                          type="date"
                          required
                          min={todayStr()}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 block text-xs font-bold text-stone-500">
                          {t.reserveTime}
                        </span>
                        <select
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                        >
                          {TIMES.map((tm) => (
                            <option key={tm} value={tm}>
                              {tm}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label className="mt-3 block">
                      <span className="mb-1 block text-xs font-bold text-stone-500">
                        {t.reserveParty}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setParty((p) => Math.max(1, p - 1))}
                          className="h-10 w-10 rounded-full bg-stone-100 text-lg font-bold transition hover:bg-stone-200"
                          aria-label="Fewer guests"
                        >
                          −
                        </button>
                        <span className="min-w-24 flex-1 rounded-xl border border-stone-300 py-2.5 text-center text-sm font-bold">
                          {party} {t.reserveGuests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setParty((p) => Math.min(12, p + 1))}
                          className="h-10 w-10 rounded-full bg-stone-100 text-lg font-bold transition hover:bg-stone-200"
                          aria-label="More guests"
                        >
                          +
                        </button>
                      </div>
                    </label>
                    <label className="mt-3 block">
                      <span className="mb-1 block text-xs font-bold text-stone-500">
                        {t.nameLabel}
                      </span>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        required
                        className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                      />
                    </label>
                    <label className="mt-3 block">
                      <span className="mb-1 block text-xs font-bold text-stone-500">
                        {t.phoneLabel}
                      </span>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        inputMode="tel"
                        required
                        className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                      />
                    </label>
                    <button
                      type="submit"
                      className="mt-5 w-full rounded-full bg-gradient-to-r from-ember-600 to-oak-500 py-3 text-base font-bold text-white shadow-lg shadow-ember-600/30 transition hover:scale-[1.02] active:scale-95"
                    >
                      {t.reserveConfirm}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
