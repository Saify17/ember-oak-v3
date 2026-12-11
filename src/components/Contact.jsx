import { useState } from 'react'
import { RESTAURANT, PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, WHATSAPP_NUMBER } from '../lib/config.js'
import Reveal from './Reveal.jsx'

export default function Contact({ t, lang }) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function send(e) {
    e.preventDefault()
    const msg = `Hi Ember & Oak! ${name.trim() ? `My name is ${name.trim()}. ` : ''}${message.trim()}`
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
    )
    setSent(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-3 py-12">
      <Reveal>
        <h2 className="font-display text-3xl font-bold md:text-4xl">{t.contactTitle}</h2>
        <p className="mt-1 max-w-xl text-stone-600">{t.contactSub}</p>
      </Reveal>
      <div className="mt-6 grid gap-5 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="flex h-full flex-col gap-3">
            <a
              href={PHONE_TEL}
              className="lift-3d flex items-center gap-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember-100 text-xl">
                📞
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-stone-500">
                  {t.contactPhone}
                </span>
                <span className="block font-bold text-ember-700">{PHONE_DISPLAY}</span>
              </span>
            </a>
            <a
              href={`mailto:${EMAIL_DISPLAY}`}
              className="lift-3d flex items-center gap-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember-100 text-xl">
                ✉️
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-stone-500">
                  {t.contactEmail}
                </span>
                <span className="block font-bold text-ember-700">{EMAIL_DISPLAY}</span>
              </span>
            </a>
            <div className="lift-3d flex items-center gap-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember-100 text-xl">
                📍
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-stone-500">
                  {t.contactAddress}
                </span>
                <span className="block text-sm font-bold leading-snug">{RESTAURANT.address}</span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="md:col-span-3">
          <form
            onSubmit={send}
            className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200"
          >
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-stone-500">{t.contactName}</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                required
                className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
              />
            </label>
            <label className="mt-3 block flex-1">
              <span className="mb-1 block text-xs font-bold text-stone-500">
                {t.contactMessage}
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contactMessagePlaceholder}
                rows={4}
                required
                className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
              />
            </label>
            <button
              type="submit"
              className="mt-4 rounded-full bg-[#25d366] py-3 text-base font-bold text-white shadow-lg transition hover:scale-[1.02] active:scale-95"
            >
              {t.contactSend}
            </button>
            {sent && (
              <p className="animate-fade-slide mt-3 rounded-xl bg-green-50 px-3 py-2 text-center text-sm font-semibold text-green-800">
                {lang === 'es'
                  ? 'WhatsApp abierto — tu mensaje está listo para enviar.'
                  : 'WhatsApp opened — your message is ready to send.'}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
