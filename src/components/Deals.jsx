import { DEALS } from '../data/menu.js'
import { formatUsd } from '../lib/config.js'
import Reveal from './Reveal.jsx'

function QtyControl({ qty, onAdd, onSetQty, id, label }) {
  if (qty === 0) {
    return (
      <button
        onClick={() => onAdd(id)}
        className="w-full rounded-full bg-gradient-to-r from-ember-600 to-oak-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-ember-600/25 transition hover:scale-[1.02] hover:shadow-lg active:scale-95"
      >
        {label}
      </button>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full bg-coal-900 text-white shadow-md">
      <button
        onClick={() => onSetQty(id, qty - 1)}
        className="px-3 py-2 text-lg font-bold transition hover:scale-110"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-6 text-center text-sm font-bold">{qty}</span>
      <button
        onClick={() => onSetQty(id, qty + 1)}
        className="px-3 py-2 text-lg font-bold transition hover:scale-110"
        aria-label="Increase quantity"
      >
        +
      </button>
    </span>
  )
}

export default function Deals({ t, lang, cart, onAdd, onSetQty }) {
  return (
    <section id="deals" className="scroll-mt-20 bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-3">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-700">
            {t.dealsTitle}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">{t.dealsTitle}</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">{t.dealsSub}</p>
        </Reveal>

        {/* F1 — three equal cream photo cards */}
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {DEALS.map((deal, i) => {
            const qty = cart[deal.id] || 0
            return (
              <Reveal key={deal.id} delay={(i % 3) * 90} className="h-full">
                <article className="lift-3d flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200">
                  <div className="relative">
                    <img
                      src={deal.photo}
                      alt={deal.name[lang]}
                      className="h-52 w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-green-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-lg">
                      {t.serves} {deal.serves[lang]}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-oak-500 px-2.5 py-1 text-xs font-extrabold text-ink shadow-lg">
                      {lang === 'es' ? 'Ahorra' : 'Save'}{' '}
                      {formatUsd(deal.wasPrice - deal.price)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-bold leading-snug">
                      {deal.name[lang]}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
                      {deal.desc[lang]}
                    </p>
                    <p className="mt-4 flex items-baseline gap-2.5">
                      <span className="font-display text-2xl font-bold text-ember-700">
                        {formatUsd(deal.price)}
                      </span>
                      <span className="text-sm text-stone-500">
                        <s>{formatUsd(deal.wasPrice)}</s>
                      </span>
                    </p>
                    <div className="mt-4">
                      <QtyControl
                        qty={qty}
                        onAdd={onAdd}
                        onSetQty={onSetQty}
                        id={deal.id}
                        label={t.addDeal}
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
