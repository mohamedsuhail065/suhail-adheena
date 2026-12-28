  import { motion } from 'framer-motion'
import wedding from '../config/wedding'

export default function Blessing() {
  const { copy } = wedding

  return (
    <section id="blessing" className="section-pad relative z-10">
      <motion.div
        className="mx-auto max-w-2xl text-center px-1 sm:px-4"
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9 }}
      >
        <div className="glass-strong golden-border lift-card rounded-3xl px-5 py-9 sm:px-12 sm:py-12 shadow-2xl">
          <p className="font-arabic text-2xl sm:text-3xl text-[#F3DCAA] mb-2">
            {copy.salaamArabic}
          </p>
          <p className="section-kicker mb-5 text-[10px]">
            {copy.bismillahEnglish}
          </p>
          <h2 className="section-title text-3xl sm:text-4xl text-text leading-snug mb-6">
            {copy.blessingHeading}
          </h2>
          <div className="ornament-line mb-6">
            <span className="text-accent text-sm">✦</span>
          </div>
          <p className="font-heading text-xl sm:text-2xl italic text-text-soft leading-relaxed mb-6">
            {copy.blessingText}
          </p>
          <p className="font-heading text-lg italic text-[#F3DCAA] mb-1">
            {copy.inshaAllah}
          </p>
          <p className="text-xs tracking-[0.18em] uppercase text-text-soft/90 mt-4">
            {copy.compliments}
          </p>
        </div>
      </motion.div>
    </section>
  )
}
