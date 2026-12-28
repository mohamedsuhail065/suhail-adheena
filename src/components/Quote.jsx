import { motion } from 'framer-motion'
import wedding from '../config/wedding'

export default function Quote() {
  const lines = wedding.copy.quote.split('\n')

  return (
    <section id="quote" className="section-pad relative z-10">
      <motion.div
        className="mx-auto max-w-2xl px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9 }}
      >
        {wedding.copy.quoteArabic ? (
          <motion.p
            lang="ar"
            dir="rtl"
            className="font-arabic text-2xl sm:text-4xl text-[#F3DCAA] leading-[1.9] mb-6 drop-shadow-[0_2px_12px_rgba(24,2,5,0.45)]"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            ﴿ {wedding.copy.quoteArabic} ﴾
          </motion.p>
        ) : (
          <p className="font-script text-5xl text-accent mb-5 leading-none">❝</p>
        )}
        <div className="ornament-line mb-6">
          <span className="text-accent text-xs">✦</span>
        </div>
        {lines.map((line, i) => (
          <motion.p
            key={line}
            className="font-heading text-2xl sm:text-[2.15rem] text-text leading-relaxed italic"
            initial={{ opacity: 0, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.14 * i }}
          >
            {line}
          </motion.p>
        ))}
        {wedding.copy.quoteSource ? (
          <p className="section-kicker mt-5 text-[10px]">
            {wedding.copy.quoteSource}
          </p>
        ) : null}
        <div className="ornament-line mt-7">
          <span className="text-accent">✦</span>
        </div>
      </motion.div>
    </section>
  )
}
