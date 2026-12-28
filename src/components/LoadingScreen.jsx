import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import wedding from '../config/wedding'

const ease = [0.22, 1, 0.36, 1]

function createRipple(e, container) {
  const rect = container.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = e.clientX - rect.left - size / 2
  const y = e.clientY - rect.top - size / 2
  const ripple = document.createElement('span')
  ripple.className = 'ripple'
  ripple.style.width = ripple.style.height = `${size}px`
  ripple.style.left = `${x}px`
  ripple.style.top = `${y}px`
  container.appendChild(ripple)
  setTimeout(() => ripple.remove(), 600)
}

function CornerFlourish({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g fill="none" stroke="#DFBA73" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 43c1-15 8-27 25-34" strokeWidth="1.1" />
        <path d="M7 31c6-3 14-5 22-4" strokeWidth="0.8" />
        <path d="M18 43c2-8 8-14 18-16" strokeWidth="0.8" />
        <path d="M28 8c3 1.2 6 4 7 8" strokeWidth="0.7" />
      </g>
      <circle cx="11" cy="11" r="2.2" fill="#C22A32" stroke="#F3DCAA" strokeWidth="0.8" />
      <path
        d="M31 6c.4 2.6 2.2 4.6 4.8 5.2-2.6.6-4.4 2.6-4.8 5.2-.4-2.6-2.2-4.6-4.8-5.2 2.6-.6 4.4-2.6 4.8-5.2Z"
        fill="#F3DCAA"
      />
    </svg>
  )
}

function IslamicArchCrest() {
  return (
    <svg className="front-crest" viewBox="0 0 92 78" aria-hidden="true">
      <g fill="none" stroke="#DFBA73" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer pointed Mughal / Islamic arch */}
        <path
          d="M16 70V42C16 26 29 18 46 6c17 12 30 20 30 36v28"
          strokeWidth="1.5"
        />
        {/* Inner scalloped arch */}
        <path
          d="M23 70V44c0-12 10-19 23-29 13 10 23 17 23 29v26"
          strokeWidth="0.85"
          strokeOpacity="0.75"
        />
        <path d="M10 70h72" strokeWidth="1.2" />
        <path d="M26 70h40" strokeWidth="0.75" strokeOpacity="0.6" />
      </g>
      {/* Crescent moon & star inside arch */}
      <path
        d="M49.5 31a11 11 0 1 0 0 21.6 8.8 8.8 0 1 1 0-21.6Z"
        fill="#F3DCAA"
      />
      <path
        d="M52.5 37.5l1.1 2.9 3.1.2-2.4 1.9.8 3-2.6-1.7-2.6 1.7.8-3-2.4-1.9 3.1-.2 1.1-2.9Z"
        fill="#DFBA73"
      />
      {/* Top finial star */}
      <circle cx="46" cy="4.2" r="1.8" fill="#F3DCAA" />
      <circle cx="16" cy="46" r="1.5" fill="#DFBA73" />
      <circle cx="76" cy="46" r="1.5" fill="#DFBA73" />
    </svg>
  )
}

function SideOrnaments({ side }) {
  const pearls = [
    [34, 18],
    [34, 34],
    [34, 50],
    [34, 66],
    [34, 82],
    [18, 22],
    [18, 40],
    [50, 26],
    [50, 44],
  ]

  return (
    <svg
      className={`front-side-ornament front-side-${side}`}
      viewBox="0 0 72 162"
      aria-hidden="true"
    >
      <g fill="none" stroke="#DFBA73" strokeLinecap="round">
        <path d="M34 0v94" strokeWidth="0.85" strokeOpacity="0.85" />
        <path d="M18 0v48" strokeWidth="0.65" strokeOpacity="0.65" />
        <path d="M50 0v52" strokeWidth="0.65" strokeOpacity="0.65" />
      </g>
      {pearls.map(([cx, cy], i) => (
        <circle
          key={`${side}-p-${i}`}
          cx={cx}
          cy={cy}
          r={i % 4 === 0 ? 2.3 : 1.75}
          fill="#F3DCAA"
          fillOpacity={i % 2 === 0 ? 0.9 : 0.45}
          stroke="#DFBA73"
          strokeWidth="0.6"
        />
      ))}
      <circle cx="18" cy="56" r="1.8" fill="#C22A32" stroke="#F3DCAA" strokeWidth="0.6" />
      <circle cx="50" cy="60" r="1.8" fill="#C22A32" stroke="#F3DCAA" strokeWidth="0.6" />

      {/* Hanging geometric lantern / diamond tassel */}
      <g transform="translate(22 94)">
        <path d="M12 0L21 15L12 31L3 15Z" fill="#DFBA73" fillOpacity="0.18" stroke="#DFBA73" strokeWidth="1" />
        <path d="M12 5L17.5 15L12 25L6.5 15Z" fill="#F3DCAA" fillOpacity="0.6" />
        <line x1="12" y1="31" x2="12" y2="45" stroke="#DFBA73" strokeWidth="0.8" />
        <circle cx="12" cy="47" r="2.2" fill="#C22A32" stroke="#F3DCAA" strokeWidth="0.7" />
      </g>
    </svg>
  )
}

function RoseDivider({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 24" aria-hidden="true">
      <g fill="none" stroke="#DFBA73" strokeWidth="0.9" strokeLinecap="round">
        <path d="M4 12c7-3 14-3 22 0" />
        <path d="M60 12c-7-3-14-3-22 0" />
        <path d="M22 12c-3-4-7-5-11-3 2 4 6 5 11 3Z" fill="#DFBA73" fillOpacity="0.22" />
        <path d="M42 12c3-4 7-5 11-3-2 4-6 5-11 3Z" fill="#DFBA73" fillOpacity="0.22" />
      </g>
      <circle cx="32" cy="12" r="5.4" fill="#C22A32" stroke="#F3DCAA" strokeWidth="0.9" />
      <path d="M29.4 11.4c1.2-2.2 4-2.2 5.2 0-1.2 2.4-4 2.4-5.2 0Z" fill="#F3DCAA" fillOpacity="0.55" />
    </svg>
  )
}

function Jewel() {
  return (
    <span className="front-jewel" aria-hidden="true">
      <span />
    </span>
  )
}

function WeddingRings() {
  return (
    <svg className="front-rings" viewBox="0 0 72 34" aria-hidden="true">
      <g fill="none" stroke="#F3DCAA" strokeWidth="1.4">
        <circle cx="28" cy="17" r="11.5" />
        <circle cx="44" cy="17" r="11.5" />
      </g>
      <circle cx="28" cy="17" r="7.8" fill="none" stroke="#DFBA73" strokeWidth="0.6" strokeOpacity="0.7" />
      <circle cx="44" cy="17" r="7.8" fill="none" stroke="#DFBA73" strokeWidth="0.6" strokeOpacity="0.7" />
    </svg>
  )
}

function Sparkles() {
  const dots = [
    { top: '16%', left: '20%', delay: '0s' },
    { top: '24%', left: '80%', delay: '1.1s' },
    { top: '46%', left: '12%', delay: '0.4s' },
    { top: '62%', left: '86%', delay: '1.8s' },
    { top: '34%', left: '48%', delay: '0.9s' },
    { top: '74%', left: '28%', delay: '1.4s' },
    { top: '20%', left: '62%', delay: '2.1s' },
    { top: '78%', left: '70%', delay: '0.6s' },
  ]

  return (
    <div className="front-sparkles" aria-hidden="true">
      {dots.map((dot, i) => (
        <span
          key={i}
          className="front-sparkle"
          style={{ top: dot.top, left: dot.left, animationDelay: dot.delay }}
        />
      ))}
    </div>
  )
}

export default function LoadingScreen({ onOpen, onStartMusic }) {
  const btnRef = useRef(null)
  const pageRef = useRef(null)
  const { groom, bride, copy, date, locations } = wedding
  const [spot, setSpot] = useState({ x: 50, y: 42 })
  const [canHover, setCanHover] = useState(false)
  const [touched, setTouched] = useState(false)
  const touchTimer = useRef(null)

  const moveSpot = (clientX, clientY) => {
    const page = pageRef.current
    if (!page) return
    const rect = page.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * 100
    const y = ((clientY - rect.top) / rect.height) * 100
    setSpot({ x, y })
  }

  const pulseTouch = () => {
    setTouched(true)
    if (touchTimer.current) clearTimeout(touchTimer.current)
    touchTimer.current = setTimeout(() => setTouched(false), 700)
  }

  const handleClick = (e) => {
    pulseTouch()
    onStartMusic?.()
    const point = e.touches?.[0] || e.changedTouches?.[0] || e
    if (btnRef.current && point.clientX != null) {
      createRipple(
        { clientX: point.clientX, clientY: point.clientY },
        btnRef.current,
      )
    }
    setTimeout(onOpen, 280)
  }

  const handlePointerMove = (e) => {
    moveSpot(e.clientX, e.clientY)
  }

  const handlePointerDown = (e) => {
    moveSpot(e.clientX, e.clientY)
    if (e.pointerType === 'touch') pulseTouch()
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const syncHover = () => setCanHover(mq.matches)
    syncHover()
    mq.addEventListener('change', syncHover)
    return () => {
      document.body.style.overflow = ''
      mq.removeEventListener('change', syncHover)
      if (touchTimer.current) clearTimeout(touchTimer.current)
    }
  }, [])

  return (
    <motion.section
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.95, ease: 'easeInOut' }}
    >
      <section
        ref={pageRef}
        className={`invite-page front-card${touched ? ' is-touched' : ''}`}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
      >
        <div className="front-paper" />
        <div className="front-glow" aria-hidden="true" />
        <div
          className="front-spot"
          style={{
            background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(243,220,170,0.2) 0%, transparent 30%)`,
          }}
          aria-hidden="true"
        />
        <div className="front-frame" aria-hidden="true" />
        <div className="front-frame front-frame-inner" aria-hidden="true" />
        <Sparkles />
        <div className="front-petals" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
        </div>

        <motion.div
          className="front-corner front-corner-tl"
          initial={{ opacity: 0, x: -8, y: -8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <CornerFlourish />
        </motion.div>
        <motion.div
          className="front-corner front-corner-tr"
          initial={{ opacity: 0, x: 8, y: -8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <CornerFlourish />
        </motion.div>
        <motion.div
          className="front-corner front-corner-bl"
          initial={{ opacity: 0, x: -8, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease }}
        >
          <CornerFlourish />
        </motion.div>
        <motion.div
          className="front-corner front-corner-br"
          initial={{ opacity: 0, x: 8, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease }}
        >
          <CornerFlourish />
        </motion.div>

        <SideOrnaments side="left" />
        <SideOrnaments side="right" />

        <div className="front-card-inner">
          <motion.p
            className="front-bismillah"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            {copy.bismillahArabic}
          </motion.p>

          <motion.p
            className="front-kicker"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
          >
            Wedding Invitation
          </motion.p>

          <motion.div
            className="front-crest-wrap"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease }}
            whileHover={canHover ? { y: -3, scale: 1.04 } : undefined}
          >
            <IslamicArchCrest />
          </motion.div>

          <motion.p
            className="front-save-script"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18, duration: 0.8, ease }}
          >
            Save the Date
          </motion.p>

          <motion.p
            className="front-mono font-heading"
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.24, duration: 0.8, ease }}
          >
            {groom.initial} & {bride.initial}
          </motion.p>

          <motion.h2
            className="front-names font-heading"
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.34, duration: 0.9, ease }}
            whileHover={canHover ? { y: -2, scale: 1.02 } : undefined}
          >
            {groom.firstName} <span className="front-amp">&</span> {bride.firstName}
          </motion.h2>

          <motion.p
            className="front-invite-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.44, duration: 0.7 }}
          >
            {copy.inshaAllah}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.7, ease }}
          >
            <Jewel />
          </motion.div>

          <motion.div
            className="front-dates-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.75, ease }}
          >
            <div className="front-date-col">
              <p className="front-date-tag">{locations.nikah.eyebrow}</p>
              <p className="front-date-day">{date.nikahWeekday} · {date.nikahDay} Jan {date.year}</p>
              <p className="front-date-meta">{date.nikahHijri} · {date.nikahTime}</p>
              <p className="front-date-venue">{locations.nikah.name}, Punnakkabazar</p>
            </div>
            <span className="front-date-sep" aria-hidden="true" />
            <div className="front-date-col">
              <p className="front-date-tag">{locations.wedding.eyebrow}</p>
              <p className="front-date-day">{date.weekday} · {date.day} Jan {date.year}</p>
              <p className="front-date-meta">{date.hijri} · {date.time}</p>
              <p className="front-date-venue">{locations.wedding.name}, Kanjirathani</p>
            </div>
          </motion.div>

          <motion.div
            className="front-rose-wrap"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.76, duration: 0.7, ease }}
            whileHover={canHover ? { scale: 1.08, y: -2 } : undefined}
          >
            <WeddingRings />
            <RoseDivider className="front-rose" />
          </motion.div>
        </div>

        <div className="front-seal-anchor">
          <motion.button
            type="button"
            onClick={handleClick}
            className="wax-seal"
            aria-label={copy.openInvitation}
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.74, duration: 0.6, ease }}
            whileHover={canHover ? { scale: 1.08 } : undefined}
            whileTap={{ scale: 0.94 }}
          >
            <span className="wax-seal-ring" aria-hidden="true" />
            <span className="wax-seal-ring wax-seal-ring-delay" aria-hidden="true" />
            <span ref={btnRef} className="wax-seal-face">
              <span className="wax-seal-text font-heading">
                {groom.initial} & {bride.initial}
              </span>
            </span>
          </motion.button>
          <button
            type="button"
            className="front-seal-hint"
            onClick={handleClick}
          >
            {copy.openInvitation}
          </button>
        </div>
      </section>
    </motion.section>
  )
}
