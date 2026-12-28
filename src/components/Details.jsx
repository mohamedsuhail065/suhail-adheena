import { motion } from 'framer-motion'
import { FiCalendar, FiClock, FiUsers } from 'react-icons/fi'
import wedding from '../config/wedding'

export default function Details() {
  const { groom, bride, date, locations } = wedding

  const cards = [
    {
      icon: FiCalendar,
      kicker: locations.nikah.sideLabel,
      title: 'Nikah Ceremony',
      lines: [
        date.nikahDisplayFull,
        date.nikahHijri,
        date.nikahTime,
        locations.nikah.name,
        ...locations.nikah.lines,
      ],
    },
    {
      icon: FiClock,
      kicker: locations.wedding.sideLabel,
      title: 'Wedding Celebration',
      lines: [
        date.displayFull,
        date.hijri,
        date.time,
        locations.wedding.name,
        ...locations.wedding.lines,
      ],
    },
    {
      icon: FiUsers,
      kicker: 'With Blessings',
      title: 'The Families',
      sections: [
        {
          label: 'Groom · Son of',
          text: groom.parents,
          sub: groom.addressLines.join(', '),
        },
        {
          label: 'Bride · Daughter of',
          text: bride.parents,
          sub: bride.addressLines.join(', '),
        },
      ],
    },
  ]

  return (
    <section id="details" className="section-pad relative z-10">
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker mb-2">
            The Celebration
          </p>
          <h2 className="section-title text-4xl sm:text-5xl text-text">
            Event Details
          </h2>
          <div className="ornament-line mt-4">
            <span className="text-accent">✦</span>
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.article
                key={card.title}
                className="glass-strong golden-border lift-card flex flex-col items-center rounded-2xl px-6 py-8 text-center shadow-xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -4 }}
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 text-[#F3DCAA]">
                  <Icon size={20} />
                </div>
                <p className="section-kicker text-[9px] mb-1.5">
                  {card.kicker}
                </p>
                <h3 className="font-heading text-2xl sm:text-[1.65rem] text-text mb-3">
                  {card.title}
                </h3>
                {card.lines ? (
                  <div className="space-y-1">
                    {card.lines.map((line) => (
                      <p key={line} className="text-sm text-text-soft leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4 text-sm text-text-soft leading-relaxed">
                    {card.sections.map((sec) => (
                      <div key={sec.label}>
                        <p className="text-[10px] tracking-[0.22em] uppercase text-accent mb-0.5">
                          {sec.label}
                        </p>
                        <p className="font-heading text-lg text-text leading-snug">
                          {sec.text}
                        </p>
                        <p className="text-xs text-text-soft mt-0.5">
                          {sec.sub}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
