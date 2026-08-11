import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-signal-teal via-signal-violet to-signal-coral text-ink-950 font-semibold shadow-glow',
  secondary: 'glass text-sand-50 hover:bg-white/10',
  ghost: 'bg-transparent text-sand-200 hover:text-white border border-white/10 hover:border-white/25',
}

/**
 * Premium button with a click-ripple, hover-lift and tap-scale.
 * Works as a real <button> so it stays fully accessible.
 */
export default function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  icon: Icon,
  disabled = false,
  type = 'button',
  ...rest
}) {
  const [ripples, setRipples] = useState([])

  const handleClick = useCallback(
    (e) => {
      if (disabled) return
      const rect = e.currentTarget.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 2
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2
      const id = Date.now() + Math.random()
      setRipples((prev) => [...prev, { id, x, y, size }])
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, 650)
      onClick?.(e)
    },
    [onClick, disabled]
  )

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      whileHover={disabled ? {} : { y: -2, scale: 1.015 }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      className={`relative isolate flex items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 text-sm transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {Icon && <Icon className="relative z-10 text-base" />}
      <span className="relative z-10">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/40 mix-blend-overlay"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            animation: 'rippleAnim 650ms ease-out forwards',
          }}
        />
      ))}
      <style>{`
        @keyframes rippleAnim {
          from { transform: scale(0); opacity: 0.65; }
          to { transform: scale(1); opacity: 0; }
        }
      `}</style>
    </motion.button>
  )
}
