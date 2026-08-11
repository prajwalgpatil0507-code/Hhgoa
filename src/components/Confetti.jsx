import React, { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLORS = ['#2DE1C2', '#8B7CFF', '#FF7A59', '#FFC24B', '#FFFFFF']

/**
 * Fires a short-lived burst of confetti particles from the top of its
 * container. Controlled entirely by the `active` boolean — mount/unmount
 * driven, no timers owned outside React.
 */
export default function Confetti({ active }) {
  const particles = useMemo(() => {
    if (!active) return []
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 480,
      rotate: Math.random() * 720 - 360,
      delay: Math.random() * 0.25,
      duration: 1.4 + Math.random() * 1.1,
      color: COLORS[i % COLORS.length],
      size: 6 + Math.random() * 7,
      shape: Math.random() > 0.5 ? '50%' : '2px',
      startX: (Math.random() - 0.5) * 200,
    }))
  }, [active])

  return (
    <div className="pointer-events-none absolute inset-0 z-50 flex justify-center overflow-visible">
      <AnimatePresence>
        {active &&
          particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 1, y: -20, x: p.startX, rotate: 0 }}
              animate={{ opacity: 0, y: 420 + Math.random() * 120, x: p.x, rotate: p.rotate }}
              exit={{ opacity: 0 }}
              transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: 0,
                width: p.size,
                height: p.size * 0.5,
                backgroundColor: p.color,
                borderRadius: p.shape,
              }}
            />
          ))}
      </AnimatePresence>
    </div>
  )
}
