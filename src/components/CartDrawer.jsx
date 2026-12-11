import { RESTAURANT, PHONE_TEL, PHONE_DISPLAY, formatUsd } from '../lib/config.js'

export default function CartDrawer({
  open,
  onClose,
  t,
  lang,
  items,
  subtotal,
  deliveryFee,
  total,
  orderType,
  setOrderType,
  name,
  setName,
  phone,
  setPhone,
  address,
  setAddress,
  onSetQty,
  onClear,
  onOrderWhatsApp,
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="animate-fade-slide absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between bg-coal-900 px-5 py-4 text-white">
          <h2 className="font-display text-xl font-bold">{t.cartTitle}</h2>
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 px-3 py-1 text-lg font-bold transition hover:bg-white/20"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="nice-scroll flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="py-10 text-center text-stone-500">{t.emptyCart}</p>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-stone-200"
                >
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.name}</p>
                    <p className="text-sm text-stone-500">
                      {formatUsd(item.price)} × {item.qty} ={' '}
                      <span className="font-bold text-ember-700">
                        {formatUsd(item.price * item.qty)}
                      </span>
                    </p>
                    <span className="mt-1 inline-flex items-center rounded-full bg-stone-100">
                      <button
                        onClick={() => onSetQty(item.id, item.qty - 1)}
                        className="px-2.5 py-1 text-base font-bold"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="min-w-5 text-center text-sm font-bold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onSetQty(item.id, item.qty + 1)}
                        className="px-2.5 py-1 text-base font-bold"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {items.length > 0 && (
            <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-stone-200">
              <div className="mb-3 flex gap-2">
                {['delivery', 'pickup'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setOrderType(type)}
                    className={`flex-1 rounded-full py-2 text-sm font-bold transition ${
                      orderType === type
                        ? 'bg-coal-900 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {type === 'delivery' ? t.deliveryOpt : t.pickupOpt}
                  </button>
                ))}
              </div>

              <label className="mb-1 block text-xs font-bold text-stone-500">
                {t.nameLabel}
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="mb-3 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
              />
              <label className="mb-1 block text-xs font-bold text-stone-500">
                {t.phoneLabel}
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                inputMode="tel"
                className="mb-3 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
              />
              {orderType === 'delivery' && (
                <>
                  <label className="mb-1 block text-xs font-bold text-stone-500">
                    {t.addressLabel}
                  </label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t.addressPlaceholder}
                    rows={2}
                    className="mb-3 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                  />
                </>
              )}
              {orderType === 'pickup' && (
                <p className="mb-3 rounded-xl bg-ember-50 px-3 py-2 text-sm text-ember-700">
                  {t.pickupNote}
                </p>
              )}

              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-stone-600">{t.subtotal}</dt>
                  <dd className="font-bold">{formatUsd(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-stone-600">{t.delivery}</dt>
                  <dd className="font-bold">
                    {deliveryFee === 0 ? t.free : formatUsd(deliveryFee)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-2 text-base">
                  <dt className="font-bold">{t.total}</dt>
                  <dd className="font-bold text-ember-700">{formatUsd(total)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-xs leading-relaxed text-stone-500">{t.tipNote}</p>

              <button
                onClick={onClear}
                className="mt-3 text-xs font-semibold text-stone-400 underline"
              >
                {t.clearCart}
              </button>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-200 bg-white px-5 py-4">
            <button
              onClick={onOrderWhatsApp}
              className="w-full rounded-full bg-[#25d366] py-3 text-base font-bold text-white shadow transition hover:scale-[1.01] hover:brightness-95 active:scale-95"
            >
              {t.orderOnWhatsApp} · {formatUsd(total)}
            </button>
            <a
              href={PHONE_TEL}
              className="mt-2 block rounded-full border-2 border-coal-900 py-2.5 text-center text-sm font-bold text-coal-900 transition hover:bg-coal-900 hover:text-white"
            >
              {t.callToOrder}: {PHONE_DISPLAY}
            </a>
          </div>
        )}
      </aside>
    </div>
  )
}
