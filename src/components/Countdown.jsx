import Countdown from 'react-countdown'
import { motion } from 'framer-motion'
import wedding from '../config/wedding'

function TimeBox({ value, label }) {
  return (
    <div className="glass lift-card flex flex-1 min-w-0 max-w-[5.75rem] flex-col items-center rounded-2xl px-1.5 py-3 sm:px-5 sm:py-5 shadow-lg">
      <span className="font-heading text-2xl sm:text-4xl text-[#F3DCAA] font-medium tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="section-kicker mt-1 sm:mt-1.5 text-[8px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.38em]">
        {label}
      </span>
    </div>
  )
}

function CountdownDisplay({ days, hours, minutes, seconds, completed }) {
  if (completed) {
    return (
      <motion.p
        className="font-heading text-2xl sm:text-3xl text-[#F3DCAA]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        Today is our Nikah · BarakAllahu Lakuma
      </motion.p>
    )
  }

  return (
    <motion.div
      className="mx-auto flex w-full max-w-md flex-nowrap items-center justify-center gap-2 sm:gap-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      <TimeBox value={days} label="Days" />
      <TimeBox value={hours} label="Hours" />
      <TimeBox value={minutes} label="Minutes" />
      <TimeBox value={seconds} label="Seconds" />
    </motion.div>
  )
}

export default function CountdownSection() {
  const { nikahDate, date, locations, copy } = wedding

  const events = [
    {
      id: 'nikah',
      eyebrow: locations.nikah.eyebrow,
      monthUpper: date.monthUpper,
      weekdayUpper: date.nikahWeekdayUpper,
      day: date.nikahDay,
      year: date.year,
      hijri: date.nikahHijri,
      time: date.nikahTime,
      venue: `${locations.nikah.name}, Punnakkabazar`,
    },
    {
      id: 'wedding',
      eyebrow: locations.wedding.eyebrow,
      monthUpper: date.monthUpper,
      weekdayUpper: date.weekdayUpper,
      day: date.day,
      year: date.year,
      hijri: date.hijri,
      time: date.time,
      venue: `${locations.wedding.name}, Kanjirathani`,
    },
  ]

  return (
    <section
      id="countdown"
      className="section-pad relative z-10 bg-gradient-to-b from-transparent via-[#2B0509]/55 to-transparent"
    >
      <div className="mx-auto max-w-4xl text-center px-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker mb-2">
            Counting Down
          </p>
          <h2 className="section-title text-4xl sm:text-5xl text-text mb-10">
            {copy.ceremonyHeading}
          </h2>
        </motion.div>

        <div className="mx-auto mb-10 grid max-w-2xl gap-6 sm:grid-cols-2">
          {events.map((ev, i) => (
            <motion.div
              key={ev.id}
              className="glass-strong golden-border lift-card w-full rounded-3xl px-6 py-8 shadow-2xl"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <p className="section-kicker text-[9px] mb-2">
                {ev.eyebrow}
              </p>
              <p className="text-xs tracking-[0.35em] uppercase text-accent mb-1">
                {ev.monthUpper}
              </p>
              <p className="text-xs tracking-[0.3em] uppercase text-text-soft mb-3">
                {ev.weekdayUpper}
              </p>
              <p className="font-heading text-7xl sm:text-8xl text-text font-medium leading-none">
                {ev.day}
              </p>
              <p className="font-heading text-lg tracking-[0.28em] text-[#F3DCAA] mt-2">
                {ev.year}
              </p>
              <div className="ornament-line my-4">
                <span className="text-accent text-sm">✦</span>
              </div>
              <p className="font-heading italic text-base text-text-soft mb-1">
                {ev.hijri}
              </p>
              <p className="text-xs tracking-[0.24em] uppercase text-[#F3DCAA] mb-1">
                {ev.time}
              </p>
              <p className="text-xs tracking-[0.16em] uppercase text-accent">
                {ev.venue}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="section-kicker mb-4 text-[10px]">
          Countdown to Nikah · {date.nikahDisplayLong} · {date.nikahTime}
        </p>
        <Countdown date={nikahDate} renderer={CountdownDisplay} />
      </div>
    </section>
  )
}
