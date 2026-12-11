import { useEffect, useState } from 'react'
import { GALLERY } from '../data/menu.js'
import Reveal from './Reveal.jsx'

export default function Gallery({ t, lang }) {
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (lightbox === null) return
    function onKey(e) {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox((i) => (i + 1) % GALLERY.length)
      if (e.key === 'ArrowLeft')
        setLightbox((i) => (i - 1 + GALLERY.length) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  return (
    <section id="gallery" className="mx-auto max-w-6xl scroll-mt-20 px-3 py-12">
      <Reveal>
        <h2 className="font-display text-3xl font-bold md:text-4xl">{t.galleryTitle}</h2>
        <p className="mt-1 text-stone-600">{t.gallerySub}</p>
      </Reveal>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        {GALLERY.map((g, i) => (
          <Reveal key={g.caption.en} delay={(i % 3) * 90}>
            <button
              onClick={() => setLightbox(i)}
              className="lift-3d group relative block w-full overflow-hidden rounded-3xl text-left shadow-sm ring-1 ring-stone-200"
              aria-label={g.caption[lang]}
            >
              <img
                src={g.photo}
                alt={g.caption[lang]}
                className={`w-full object-cover transition duration-500 group-hover:scale-110 ${
                  i === 0 ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[4/3]'
                }`}
                loading="lazy"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3 pb-3 pt-10 text-sm font-bold text-white opacity-0 transition duration-300 group-hover:opacity-100">
                {g.caption[lang]}
              </span>
              <span className="absolute right-2 top-2 rounded-full bg-black/50 px-2 py-1 text-xs font-bold text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                ⤢
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="animate-fade-slide fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-white/15 px-4 py-2 text-lg font-bold text-white backdrop-blur transition hover:bg-white/25"
            aria-label="Close"
          >
            ✕
          </button>
          <button
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-3 py-2 text-xl font-bold text-white backdrop-blur transition hover:bg-white/25"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length)
            }}
            aria-label="Previous photo"
          >
            ←
          </button>
          <img
            src={GALLERY[lightbox].photo}
            alt={GALLERY[lightbox].caption[lang]}
            className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 text-center font-bold text-white">
            {GALLERY[lightbox].caption[lang]}
          </p>
          <p className="mt-1 text-sm text-white/60">
            {lightbox + 1} / {GALLERY.length}
          </p>
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 px-3 py-2 text-xl font-bold text-white backdrop-blur transition hover:bg-white/25"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox + 1) % GALLERY.length)
            }}
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      )}
    </section>
  )
}
