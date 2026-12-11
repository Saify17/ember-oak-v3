const ITEMS = [
  '🔥 Oak-fired daily',
  '★ 4.8 · 2,400+ reviews',
  '🚚 Free delivery over $35',
  '🥩 Brisket · Ribs · Burgers',
  '🍰 Pecan pie, baked in-house',
  '📍 South Congress, Austin',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="overflow-hidden border-y border-ember-600/20 bg-gradient-to-r from-ember-600 via-ember-500 to-oak-500 py-2.5 text-white">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-sm font-bold tracking-wide">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            {item}
            <span className="text-white/60">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}
