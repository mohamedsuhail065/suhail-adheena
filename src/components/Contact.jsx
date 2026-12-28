import { motion } from 'framer-motion'
import { FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import wedding from '../config/wedding'

export default function Contact() {
  const { groomFamily, brideFamily } = wedding.contact
  const groomPhone = groomFamily.phones[0]

  return (
    <section id="contact" className="section-pad relative z-10">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker mb-2">
            Get in Touch
          </p>
          <h2 className="section-title text-4xl sm:text-5xl text-text mb-10">
            Contact
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Primary: Groom's Family */}
          <motion.div
            className="glass-strong golden-border lift-card flex flex-col justify-between rounded-3xl px-5 py-7 sm:px-7 sm:py-9 shadow-2xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 text-[#F3DCAA]">
                <FiPhone size={20} />
              </div>
              <p className="section-kicker text-[9px] mb-1.5">
                {groomFamily.heading}
              </p>
              <p className="font-heading text-xl text-text mb-1">
                {groomFamily.parents}
              </p>
              <p className="text-xs text-text-soft mb-5">
                {groomFamily.address}
              </p>
              <p className="font-heading text-2xl sm:text-3xl text-[#F3DCAA] tracking-wide mb-6">
                {groomPhone.display}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={groomPhone.href}
                className="btn-glow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3 text-xs tracking-[0.18em] uppercase transition-transform duration-300"
              >
                <FiPhone size={14} />
                Call
              </a>
              <a
                href={groomPhone.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3 text-xs tracking-[0.18em] uppercase transition-transform duration-300"
              >
                <FaWhatsapp size={16} />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Secondary: Bride's Family */}
          <motion.div
            className="glass-strong golden-border lift-card flex flex-col justify-between rounded-3xl px-5 py-7 sm:px-7 sm:py-9 shadow-2xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 text-[#F3DCAA]">
                <FiPhone size={20} />
              </div>
              <p className="section-kicker text-[9px] mb-1.5">
                {brideFamily.heading}
              </p>
              <p className="font-heading text-xl text-text mb-1">
                {brideFamily.parents}
              </p>
              <p className="text-xs text-text-soft mb-5">
                {brideFamily.address}
              </p>
            </div>
            <div className="space-y-3">
              {brideFamily.phones.map((phone) => (
                <div
                  key={phone.href}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-accent/25 bg-[#38070C]/55 px-3 py-2 sm:px-4 sm:py-2.5"
                >
                  <a
                    href={phone.href}
                    className="whitespace-nowrap font-heading text-[1.05rem] sm:text-xl text-[#F3DCAA] tracking-wide hover:text-text transition-colors"
                  >
                    {phone.display}
                  </a>
                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <a
                      href={phone.href}
                      aria-label={`Call ${phone.display}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/45 text-[#F3DCAA] hover:bg-accent hover:text-[#36060B] transition-colors"
                    >
                      <FiPhone size={14} />
                    </a>
                    <a
                      href={phone.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${phone.display}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/45 text-[#F3DCAA] hover:bg-accent hover:text-[#36060B] transition-colors"
                    >
                      <FaWhatsapp size={15} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
