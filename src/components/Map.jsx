import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import { MdQrCode2 } from 'react-icons/md'
import wedding from '../config/wedding'

export default function Map() {
  const { locations, copy } = wedding
  const cards = [locations.nikah, locations.wedding]
  const [openQrId, setOpenQrId] = useState(null)

  return (
    <section id="map" className="section-pad relative z-10">
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker mb-3">
            {copy.locationEyebrow}
          </p>
          <h2 className="section-title text-4xl sm:text-5xl md:text-6xl text-text">
            {copy.locationHeading}
          </h2>
          <div className="ornament-line mt-4">
            <span className="text-accent">✦</span>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm text-text-soft">
            {copy.locationIntro}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((place, i) => {
            const qrOpen = openQrId === place.id
            return (
              <motion.article
                key={place.id}
                className="location-card lift-card flex flex-col overflow-hidden rounded-2xl shadow-[0_22px_55px_rgba(16,2,4,0.45)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                whileHover={{ y: -5 }}
              >
                <div className="min-h-[210px] aspect-[16/10] w-full bg-[#2B0509]">
                  <iframe
                    title={`Map of ${place.name}`}
                    src={place.embedUrl}
                    className="h-full w-full border-0 grayscale-[12%] contrast-[0.98] saturate-[0.9]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 pt-7 pb-8 text-center sm:px-8">
                  <p className="section-kicker mb-1.5 text-text-soft">
                    {place.eyebrow} · {place.sideLabel}
                  </p>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#F3DCAA] mb-1">
                    {place.dateLabel}
                  </p>
                  <p className="font-heading italic text-sm text-text-soft mb-3">
                    {place.hijri}{place.time ? ` · ${place.time}` : ''}
                  </p>
                  <h3 className="font-heading text-2xl sm:text-[1.85rem] text-text tracking-[0.04em] mb-1.5">
                    {place.name}
                  </h3>
                  {place.lines.map((line) => (
                    <p key={line} className="text-sm text-text-soft leading-relaxed">
                      {line}
                    </p>
                  ))}

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={place.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="map-view-btn"
                    >
                      View on Map
                      <FiExternalLink size={13} aria-hidden="true" />
                    </a>
                    {place.qrImage ? (
                      <button
                        type="button"
                        onClick={() => setOpenQrId(qrOpen ? null : place.id)}
                        className="btn-outline inline-flex min-h-[2.75rem] items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-[0.65rem] tracking-[0.2em] uppercase cursor-pointer"
                        aria-expanded={qrOpen}
                      >
                        <MdQrCode2 size={15} aria-hidden="true" />
                        {qrOpen ? 'Hide QR' : 'Location QR'}
                      </button>
                    ) : null}
                  </div>

                  <AnimatePresence initial={false}>
                    {qrOpen && place.qrImage ? (
                      <motion.div
                        key="qr"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 flex flex-col items-center">
                          <div className="rounded-xl bg-white p-2.5 shadow-lg ring-1 ring-accent/50">
                            <img
                              src={place.qrImage}
                              alt={`Location QR code for ${place.name}`}
                              className="h-36 w-36 object-contain"
                              loading="lazy"
                            />
                          </div>
                          <p className="mt-2 text-xs text-text-soft">
                            Scan with your phone camera for directions
                          </p>
                          {place.qrUrl ? (
                            <a
                              href={place.qrUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 text-[11px] tracking-[0.12em] text-accent underline underline-offset-4 hover:text-[#F3DCAA]"
                            >
                              Open QR link directly
                            </a>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
