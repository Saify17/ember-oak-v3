import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import MenuSection from './components/MenuSection.jsx'
import Deals from './components/Deals.jsx'
import Gallery from './components/Gallery.jsx'
import Reviews from './components/Reviews.jsx'
import Reservations from './components/Reservations.jsx'
import Faq from './components/Faq.jsx'
import InfoSection from './components/InfoSection.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import { MENU, DEALS } from './data/menu.js'
import { STRINGS } from './lib/i18n.js'
import { RESTAURANT, WHATSAPP_NUMBER, formatUsd } from './lib/config.js'

const CART_KEY = 'ember-oak-cart-v1'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '{}')
  } catch {
    return {}
  }
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [orderType, setOrderType] = useState('delivery')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  const t = STRINGS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = 'ltr'
  }, [lang])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const allItems = useMemo(() => [...MENU, ...DEALS], [])

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => {
          const item = allItems.find((i) => i.id === id)
          if (!item) return null
          return {
            id,
            qty,
            price: item.price,
            photo: item.photo,
            name: item.name[lang],
          }
        })
        .filter(Boolean),
    [cart, allItems, lang],
  )

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0)
  const subtotal = cartItems.reduce((s, i) => s + i.qty * i.price, 0)
  const deliveryFee =
    subtotal === 0 || orderType === 'pickup'
      ? 0
      : subtotal >= RESTAURANT.freeDeliveryAbove
        ? 0
        : RESTAURANT.deliveryFee
  const total = subtotal + deliveryFee

  function addToCart(id) {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
  }

  function setQty(id, qty) {
    setCart((c) => {
      const next = { ...c }
      if (qty <= 0) delete next[id]
      else next[id] = qty
      return next
    })
  }

  function openWhatsApp() {
    let message = t.whatsappGreeting
    if (cartItems.length > 0) {
      const lines = cartItems.map(
        (i) => `• ${i.qty} × ${i.name} — ${formatUsd(i.qty * i.price)}`,
      )
      message += `\n\n${lines.join('\n')}\n\n${t.subtotal}: ${formatUsd(subtotal)}\n${t.delivery}: ${
        deliveryFee === 0 ? t.free : formatUsd(deliveryFee)
      }\n${t.total}: ${formatUsd(total)}\n${t.orderType}: ${
        orderType === 'delivery' ? t.orderTypeDelivery : t.orderTypePickup
      }`
      if (name.trim()) message += `\n${t.nameLabel}: ${name.trim()}`
      if (phone.trim()) message += `\n${t.phoneLabel}: ${phone.trim()}`
      if (orderType === 'delivery' && address.trim())
        message += `\n${t.addressLabel}: ${address.trim()}`
    }
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
    )
  }

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Header
        t={t}
        lang={lang}
        onToggleLang={() => setLang(lang === 'en' ? 'es' : 'en')}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />
      <main>
        <Hero t={t} lang={lang} onOrderWhatsApp={openWhatsApp} />
        <Marquee />
        <About t={t} lang={lang} />
        <MenuSection
          t={t}
          lang={lang}
          cart={cart}
          onAdd={addToCart}
          onSetQty={setQty}
        />
        <Deals
          t={t}
          lang={lang}
          cart={cart}
          onAdd={addToCart}
          onSetQty={setQty}
        />
        <Gallery t={t} lang={lang} />
        <Reviews t={t} lang={lang} onOrderWhatsApp={openWhatsApp} />
        <Reservations t={t} lang={lang} />
        <Faq t={t} lang={lang} />
        <InfoSection t={t} lang={lang} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer t={t} lang={lang} onOrderWhatsApp={openWhatsApp} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        t={t}
        lang={lang}
        items={cartItems}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        total={total}
        orderType={orderType}
        setOrderType={setOrderType}
        name={name}
        setName={setName}
        phone={phone}
        setPhone={setPhone}
        address={address}
        setAddress={setAddress}
        onSetQty={setQty}
        onClear={() => setCart({})}
        onOrderWhatsApp={openWhatsApp}
      />

      <WhatsAppFloat t={t} />

      {/* Sticky mobile order bar — pinned call + order buttons */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-white/95 px-3 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.15)] backdrop-blur md:hidden">
        <button
          onClick={() => setCartOpen(true)}
          className="flex-1 rounded-full border-2 border-coal-900 py-2.5 text-sm font-bold text-coal-900"
        >
          🛒 {t.viewCart}
          {cartCount > 0 ? ` (${cartCount}) · ${formatUsd(total)}` : ''}
        </button>
        <button
          onClick={openWhatsApp}
          className="flex-1 rounded-full bg-[#25d366] py-2.5 text-sm font-bold text-white"
        >
          {t.orderWhatsApp}
        </button>
      </div>
    </div>
  )
}
