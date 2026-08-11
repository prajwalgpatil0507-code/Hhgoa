import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiTerminal, FiMapPin } from 'react-icons/fi'

const TYPE_WORDS = ['Builders.', 'Hackers.', 'Founders.', 'Designers.', 'Dreamers.']

function useTypewriter(words, speed = 90, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero({ onCtaClick }) {
  const typed = useTypewriter(TYPE_WORDS)

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center"
    >
      <motion.div
        variants={item}
        className="glass mb-8 flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-signal-teal"
      >
        <FiMapPin className="text-sm" />
        Goa, India · Feb 2026
      </motion.div>

      <motion.div variants={item} className="mb-6 flex items-center gap-2 font-mono text-sm text-sand-200/70">
        <FiTerminal className="text-signal-teal" />
        <span className="tracking-widest">HH_GOA://2026</span>
      </motion.div>

      <motion.h1
        variants={item}
        className="font-display max-w-4xl text-balance text-5xl font-semibold leading-[1.05] sm:text-6xl md:text-7xl"
      >
        Forge your identity as a{' '}
        <span className="text-gradient">Hackers House</span>
        <br className="hidden sm:block" /> Goa 2026 builder.
      </motion.h1>

      <motion.p variants={item} className="mt-6 max-w-xl text-balance text-base text-sand-200/70 sm:text-lg">
        Generate a premium, shareable Builder ID card in seconds — upload your photo, pick your
        stack, and let the machine crown you with a title worthy of the beach and the build.
      </motion.p>

      <motion.div variants={item} className="mt-4 h-7 font-mono text-sm text-signal-violet sm:text-base">
        Built for {typed}
        <span className="terminal-caret" />
      </motion.div>

      <motion.div variants={item} className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <button
          onClick={onCtaClick}
          className="group relative flex items-center gap-2 rounded-xl bg-gradient-to-r from-signal-teal via-signal-violet to-signal-coral px-7 py-3.5 font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          Build my ID card
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
        <div className="glass rounded-xl px-5 py-3 font-mono text-xs text-sand-200/60">
          #FrameInGoa
        </div>
      </motion.div>

      <motion.div
        variants={item}
        className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] font-mono uppercase tracking-[0.25em] text-sand-200/40"
      >
        <span>500+ builders</span>
        <span className="h-1 w-1 rounded-full bg-sand-200/30" />
        <span>72 hours</span>
        <span className="h-1 w-1 rounded-full bg-sand-200/30" />
        <span>1 unforgettable house</span>
      </motion.div>
    </motion.section>
  )
}
