import React, { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { FiUser } from 'react-icons/fi'

/**
 * The card itself. Forwarded ref is what html2canvas snapshots, so this
 * component intentionally avoids anything html2canvas struggles with
 * (backdrop-filter is fine to *display* but we bake a solid fallback
 * background behind it so the exported PNG never looks washed out).
 */
const BuilderCard = forwardRef(function BuilderCard(
  { name, stack, title, photo, zoom, quote, cardNumber },
  ref
) {
  const displayName = name?.trim() || 'Your Name'
  const displayStack = stack?.trim() || 'Your Stack'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -6 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
      className="w-full max-w-sm mx-auto"
    >
      <div className="gradient-border shadow-card">
        <div
          ref={ref}
          className="gradient-border-inner card-shine scanlines relative overflow-hidden px-7 py-8"
          style={{
            background:
              'linear-gradient(160deg, #10121A 0%, #0B0D10 55%, #120E16 100%)',
          }}
        >
          {/* corner glow blobs baked in for export fidelity */}
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(45,225,194,0.35), transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(139,124,255,0.32), transparent 70%)' }}
          />

          {/* header */}
          <div className="relative z-10 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-signal-teal to-signal-violet text-[11px] font-bold text-ink-950">
                HH
              </div>
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                HH GOA 2026
              </span>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-sand-200/60">
              Builder ID
            </span>
          </div>

          {/* photo */}
          <div className="relative z-10 mb-6 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 -m-1.5 rounded-full bg-gradient-to-br from-signal-teal via-signal-violet to-signal-coral opacity-80 blur-[2px]" />
              <div className="relative h-32 w-32 overflow-hidden rounded-full ring-4 ring-ink-900 bg-ink-800">
                {photo ? (
                  <img
                    src={photo}
                    alt={displayName}
                    className="h-full w-full object-cover"
                    style={{ transform: `scale(${zoom || 1})` }}
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-4xl text-sand-200/20">
                    <FiUser />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* identity */}
          <div className="relative z-10 mb-6 text-center">
            <h3 className="font-display truncate text-2xl font-semibold text-white">{displayName}</h3>
            <p className="mt-1 truncate font-mono text-xs uppercase tracking-[0.2em] text-signal-teal">
              {displayStack}
            </p>
          </div>

          {/* title badge */}
          <div className="relative z-10 mb-6 flex justify-center">
            <div className="glass rounded-full px-4 py-2 text-center">
              <span className="font-display text-sm font-medium text-gradient">
                {title || 'Awaiting your title…'}
              </span>
            </div>
          </div>

          {/* divider */}
          <div className="relative z-10 mb-5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* quote */}
          {quote && (
            <p className="relative z-10 mb-5 text-center font-mono text-[11px] italic leading-relaxed text-sand-200/50">
              “{quote}”
            </p>
          )}

          {/* footer */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-sand-200/40">
            <span>#FrameInGoa</span>
            <span>№ {cardNumber}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
})

export default BuilderCard
