import { motion } from 'framer-motion'
import wedding from '../config/wedding'

export default function Footer() {
  const { groom, bride, date, locations, copy } = wedding

  return (
    <footer className="relative z-10 border-t border-accent/25 bg-[#260408]/92 px-6 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-xs tracking-[0.2em] uppercase text-text-soft mb-3">
          {copy.footerLove}
        </p>
        <p className="font-heading text-3xl sm:text-4xl text-text mb-2 tracking-[0.04em]">
          {groom.firstName} <span className="font-script text-accent text-3xl sm:text-4xl mx-1">&</span> {bride.firstName}
        </p>
        <p className="section-kicker mt-2 leading-relaxed">
          {date.nikahDisplayLong} ({date.nikahHijri}) · {date.displayLong} ({date.hijri})
        </p>
        <p className="font-heading italic text-sm text-text-soft mt-1.5">
          {locations.nikah.name}, Punnakkabazar · {locations.wedding.name}, Kanjirathani
        </p>
        <div className="ornament-line mt-6">
          <span className="text-accent text-sm">✦</span>
        </div>
      </motion.div>
    </footer>
  )
}
