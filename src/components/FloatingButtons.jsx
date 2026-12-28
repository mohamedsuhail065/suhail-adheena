import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiVolume2, FiVolumeX } from 'react-icons/fi'
import wedding from '../config/wedding'

export default function FloatingButtons({ musicPlaying, onToggleMusic }) {
  const { contact } = wedding

  const buttons = [
    {
      id: 'music',
      label: musicPlaying ? 'Mute music' : 'Play music',
      icon: musicPlaying ? FiVolume2 : FiVolumeX,
      onClick: onToggleMusic,
      href: null,
      active: musicPlaying,
    },
    {
      id: 'map',
      label: 'Open location',
      icon: FiMapPin,
      href: '#map',
      onClick: null,
    },
    {
      id: 'call',
      label: 'Call now',
      icon: FiPhone,
      href: contact.phoneHref,
      onClick: null,
    },
  ]

  return (
    <div className="fixed bottom-[max(1rem,calc(env(safe-area-inset-bottom)+0.75rem))] right-[max(0.85rem,calc(env(safe-area-inset-right)+0.65rem))] z-40 flex flex-col gap-2.5 sm:bottom-8 sm:right-6 sm:gap-3">
      {buttons.map((btn, i) => {
        const Icon = btn.icon
        const className = `flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full shadow-xl touch-manipulation transition-all duration-300 ${
          btn.active
            ? 'bg-accent text-[#36060B] shadow-[0_8px_24px_rgba(223,186,115,0.38)]'
            : 'bg-[#4A0B11]/90 text-[#F3DCAA] border border-accent/55 backdrop-blur-md hover:bg-accent hover:text-[#36060B] hover:shadow-[0_8px_22px_rgba(223,186,115,0.35)]'
        }`

        const content = (
          <motion.span
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 260 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className={className}
          >
            <Icon size={18} />
          </motion.span>
        )

        if (btn.href) {
          return (
            <a
              key={btn.id}
              href={btn.href}
              target={btn.href.startsWith('http') ? '_blank' : undefined}
              rel={btn.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={btn.label}
              title={btn.label}
            >
              {content}
            </a>
          )
        }

        return (
          <button
            key={btn.id}
            type="button"
            onClick={btn.onClick}
            aria-label={btn.label}
            aria-pressed={btn.id === 'music' ? btn.active : undefined}
            title={btn.label}
            className="p-0 border-0 bg-transparent cursor-pointer"
          >
            {content}
          </button>
        )
      })}
    </div>
  )
}
