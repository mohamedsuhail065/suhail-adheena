import { useMemo } from 'react'

function RosePetal({ style, isGold }) {
  return (
    <svg
      viewBox="0 0 24 28"
      className="floating-leaf"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M12 2C6 7 2 14 5 21c2 4.5 6 6 7 5.5 1 .5 5-1 7-5.5 3-7-1-14-7-19Z"
        fill={isGold ? '#E2BD75' : '#C82F37'}
        fillOpacity={isGold ? 0.55 : 0.48}
      />
      <path
        d="M12 5c-2.5 5-3 11 0 18"
        stroke={isGold ? '#F3DCAA' : '#F29898'}
        strokeWidth="0.7"
        strokeOpacity="0.4"
        fill="none"
      />
    </svg>
  )
}

export default function FloatingLeaves({ count = 12 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 9 + 4) % 95}%`,
        size: 13 + (i % 4) * 4,
        duration: 15 + (i % 6) * 3,
        delay: i * 1.3,
        isGold: i % 3 === 0,
        opacity: 0.35 + (i % 4) * 0.1,
      })),
    [count],
  )

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map(({ id, left, size, duration, delay, isGold, opacity }) => (
        <RosePetal
          key={id}
          isGold={isGold}
          style={{
            left,
            top: '-36px',
            width: size,
            height: size * 1.15,
            opacity,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  )
}
