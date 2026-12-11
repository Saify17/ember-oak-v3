// ── Ember & Oak — site config ───────────────────────────────────────────
// WhatsApp orders go to the owner's WhatsApp: +92 304 7437115 (set by Saify,
// 2026-12-05). Displayed US call number below stays as the fictional
// restaurant's phone — only the WhatsApp destination is the real number.
export const WHATSAPP_NUMBER = '923047437115'
export const PHONE_DISPLAY = '(512) 555-0148' // PLACEHOLDER
export const PHONE_TEL = 'tel:+15125550148'
export const EMAIL_DISPLAY = 'hello@emberandoak.com' // PLACEHOLDER

export const RESTAURANT = {
  name: 'Ember & Oak',
  tagline: 'Oak-fired BBQ & Texas comfort food in Austin',
  taglineEs: 'BBQ al roble y comida texana en Austin',
  address: '1200 S Congress Ave, Austin, TX 78704',
  rating: 4.8,
  reviewCount: 2400,
  hoursShort: '11 AM – 10 PM',
  minOrder: 12,
  deliveryFee: 2.99,
  freeDeliveryAbove: 35,
  deliveryTime: '30–45 min',
  deliveryAreas: [
    'Downtown',
    'South Congress',
    'Zilker',
    'Mueller',
    'Hyde Park',
    'Round Rock',
    'Cedar Park',
    'Pflugerville',
  ],
}

// Sun–Thu 11:00–22:00, Fri–Sat 11:00–23:00
export const HOURS = {
  weekday: { open: 11, close: 22, label: 'Sun – Thu' },
  weekend: { open: 11, close: 23, label: 'Fri – Sat' },
}

export function isOpenNow(date = new Date()) {
  const day = date.getDay() // 0 = Sunday
  const h = date.getHours() + date.getMinutes() / 60
  const rule = day === 5 || day === 6 ? HOURS.weekend : HOURS.weekday
  return h >= rule.open && h < rule.close
}

export function hoursTodayLabel(date = new Date()) {
  const day = date.getDay()
  const rule = day === 5 || day === 6 ? HOURS.weekend : HOURS.weekday
  const fmt = (n) => {
    const hr = n % 12 === 0 ? 12 : n % 12
    return `${hr} ${n < 12 ? 'AM' : 'PM'}`
  }
  return `${rule.label} · ${fmt(rule.open)} – ${fmt(rule.close)}`
}

export function formatUsd(n) {
  return `$${n.toFixed(2)}`
}
