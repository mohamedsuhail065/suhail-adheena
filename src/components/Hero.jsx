import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import wedding from '../config/wedding'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.2])

  const { groom, bride, date, locations, copy, images } = wedding

  const eventCards = [
    {
      label: locations.nikah.eyebrow,
      weekday: date.nikahWeekday,
      dateText: `${date.nikahDay} JANUARY ${date.year}`,
      hijri: date.nikahHijri,
      time: date.nikahTime,
      venue: `${locations.nikah.name}, Punnakkabazar`,
    },
    {
      label: locations.wedding.eyebrow,
      weekday: date.weekday,
      dateText: `${date.day} JANUARY ${date.year}`,
      hijri: date.hijri,
      time: date.time,
      venue: `${locations.wedding.name}, Kanjirathani`,
    },
  ]

  const scrollToInvitation = () => {
    document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src={images.hero}
          alt=""
          className="h-full w-full object-cover object-[center_28%] scale-110"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#38070C]/62" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#38070C]/70 via-[#5E0F15]/68 to-[#38070C]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20 text-center"
      >
        <motion.p
          className="font-arabic text-xl sm:text-2xl text-[#F3DCAA] mb-2 drop-shadow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {copy.bismillahArabic}
        </motion.p>

        <motion.p
          className="section-kicker mb-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {copy.heroEyebrow}
        </motion.p>

        <motion.p
          className="font-heading text-lg sm:text-2xl text-text-soft italic mb-8"
          initial={{ opacity: 0, filter: 'blur(8px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.35 }}
        >
          {copy.heroInvite}
        </motion.p>

        <motion.h2
          className="font-heading text-[2.15rem] sm:text-6xl md:text-7xl font-medium text-text tracking-[0.05em] leading-[1.08]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {groom.firstName}
        </motion.h2>
        <motion.p
          className="font-script text-5xl sm:text-6xl text-accent my-1 leading-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          &
        </motion.p>
        <motion.h2
          className="font-heading text-[2.15rem] sm:text-6xl md:text-7xl font-medium text-text tracking-[0.05em] leading-[1.08] mb-9"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {bride.firstName}
        </motion.h2>

        <motion.div
          className="ornament-line mb-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
        >
          <span className="text-accent text-lg">✦</span>
        </motion.div>

        <motion.div
          className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7 }}
        >
          {eventCards.map((ev) => (
            <div
              key={ev.label}
              className="glass rounded-2xl px-5 py-5 text-center shadow-lg"
            >
              <p className="section-kicker text-[9px] mb-1.5">{ev.label}</p>
              <p className="font-heading text-xl sm:text-2xl text-text">
                {ev.weekday}
              </p>
              <p className="font-heading text-lg sm:text-xl tracking-[0.14em] uppercase text-[#F3DCAA]">
                {ev.dateText}
              </p>
              <p className="font-heading italic text-sm sm:text-base text-text-soft mt-0.5">
                ({ev.hijri})
              </p>
              <p className="text-xs tracking-[0.2em] uppercase text-accent mt-2">
                {ev.time}
              </p>
              <p className="text-xs tracking-[0.12em] text-text-soft mt-1">
                {ev.venue}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.button
          type="button"
          onClick={scrollToInvitation}
          className="btn-glow mt-11 rounded-full px-8 py-3 text-xs sm:text-sm tracking-[0.2em] uppercase transition-transform duration-300"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          {copy.joinCelebration}
        </motion.button>
      </motion.div>
    </section>
  )
}
