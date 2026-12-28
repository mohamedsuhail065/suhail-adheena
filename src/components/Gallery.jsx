import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import wedding from '../config/wedding'

export default function Gallery() {
  const { images } = wedding
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!active) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])

  return (
    <section id="gallery" className="section-pad relative z-10">
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker mb-2">
            Memories
          </p>
          <h2 className="section-title text-4xl sm:text-5xl text-text">
            Gallery
          </h2>
          <div className="ornament-line mt-4">
            <span className="text-accent">✦</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
          {images.gallery.map((img, i) => (
            <motion.button
              key={img.id}
              type="button"
              onClick={() => setActive(img)}
              className={`gallery-tile group relative overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                img.featured
                  ? 'col-span-2 aspect-[4/5] sm:col-span-1 sm:aspect-[3/4]'
                  : 'aspect-[3/4]'
              }`}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#38070C]/0 group-hover:bg-[#38070C]/25 transition-colors duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1F0306]/85 p-5 sm:p-8 backdrop-blur-sm"
            style={{
              paddingTop: 'max(1.25rem, calc(env(safe-area-inset-top) + 1rem))',
              paddingBottom: 'max(1.25rem, calc(env(safe-area-inset-bottom) + 1rem))',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative max-h-[82dvh] max-w-3xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute right-2 top-2 sm:-right-3 sm:-top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-accent/60 bg-[#4A0B11]/95 text-[#FAF3E8] shadow-lg hover:bg-accent hover:text-[#36060B] transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <FiX size={20} />
              </button>
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[82dvh] w-full rounded-2xl border border-accent/40 object-contain shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
