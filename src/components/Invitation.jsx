import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import wedding from '../config/wedding'

export default function Invitation() {
  const { invitations, copy } = wedding
  const [activeId, setActiveId] = useState(invitations[0].id)
  const activeCard = invitations.find((c) => c.id === activeId) ?? invitations[0]

  return (
    <section id="invitation" className="section-pad relative z-10">
      <div className="mx-auto max-w-xl">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker mb-2">
            Our Invitation
          </p>
          <h2 className="section-title text-4xl sm:text-5xl text-text">
            You Are Invited
          </h2>
          <div className="ornament-line mt-4">
            <span className="text-accent">✦</span>
          </div>
          <p className="mt-4 font-heading italic text-lg text-text-soft">
            {copy.inshaAllah}
          </p>
        </motion.div>

        <div
          className="mb-7 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Wedding invitation cards"
        >
          {invitations.map((card) => {
            const isActive = card.id === activeCard.id
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(card.id)}
                className={`invite-tab${isActive ? ' is-active' : ''}`}
              >
                {card.label}
              </button>
            )
          })}
        </div>

        <motion.div
          className="group relative mx-auto"
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-4 rounded-3xl bg-accent/15 blur-2xl opacity-55 group-hover:opacity-85 transition-opacity duration-500" />
          <div className="paper-frame relative overflow-hidden rounded-2xl p-3 sm:p-4 transition-transform duration-500 group-hover:scale-[1.015]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeCard.id}
                src={activeCard.src}
                alt={activeCard.alt}
                className="w-full rounded-xl object-contain"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
          </div>
          <p className="mt-5 text-center font-heading italic text-text-soft text-lg">
            {activeCard.caption}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
