import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * Ambient backdrop: gradient blobs, a faint grid, film grain and a
 * mouse-follow glow. Fixed + pointer-events-none so it never interferes
 * with interaction, and it never re-renders React state on mousemove
 * (updates a CSS var directly for performance).
 */
export default function Background() {
  const glowRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      if (!glowRef.current) return
      glowRef.current.style.setProperty('--mx', `${e.clientX}px`)
      glowRef.current.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      {/* base grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
        }}
      />

      {/* mouse glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(139,124,255,0.10), transparent 70%)',
        }}
      />

      {/* floating gradient blobs */}
      <motion.div
        className="absolute -top-32 -left-24 h-[36rem] w-[36rem] rounded-full blur-[120px] animate-float"
        style={{ background: 'radial-gradient(circle, rgba(45,225,194,0.35), transparent 65%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full blur-[120px] animate-floatSlow"
        style={{ background: 'radial-gradient(circle, rgba(139,124,255,0.35), transparent 65%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full blur-[130px] animate-float"
        style={{ background: 'radial-gradient(circle, rgba(255,122,89,0.22), transparent 65%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.6 }}
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#07080A_90%)]" />

      {/* film grain */}
      <div className="grain-overlay bg-grain" />
    </div>
  )
}
