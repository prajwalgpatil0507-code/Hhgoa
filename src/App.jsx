import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import html2canvas from 'html2canvas'
import {
  FiDownload,
  FiShare2,
  FiCopy,
  FiCheck,
  FiSun,
  FiMoon,
  FiZap,
  FiGithub,
} from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'
import Background from './components/Background.jsx'
import Hero from './components/Hero.jsx'
import UploadForm from './components/UploadForm.jsx'
import BuilderCard from './components/BuilderCard.jsx'
import Button from './components/Button.jsx'
import Confetti from './components/Confetti.jsx'
import { getRandomTitle, getRandomQuote } from './utils/titles.js'

const TWEET_TEXT = "I'm attending Hackers House Goa 2026 🚀\n#FrameInGoa"

export default function App() {
  const [name, setName] = useState('')
  const [stack, setStack] = useState('')
  const [photo, setPhoto] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [title, setTitle] = useState('')
  const [quote, setQuote] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isLight, setIsLight] = useState(false)
  const [cardNumber] = useState(() => String(Math.floor(1000 + Math.random() * 8999)))

  const cardRef = useRef(null)
  const formSectionRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight)
  }, [isLight])

  const handleGenerateTitle = useCallback(() => {
    setIsGenerating(true)
    setShowConfetti(false)
    // brief “thinking” delay makes the generator feel alive
    setTimeout(() => {
      setTitle(getRandomTitle())
      setQuote(getRandomQuote())
      setIsGenerating(false)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1800)
    }, 550)
  }, [])

  const scrollToForm = useCallback(() => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return
    setIsDownloading(true)
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#0B0D10',
        scale: 3,
        useCORS: true,
        logging: false,
      })
      const link = document.createElement('a')
      const safeName = (name || 'builder').trim().replace(/\s+/g, '-').toLowerCase()
      link.download = `hh-goa-2026-${safeName}.png`
      link.href = canvas.toDataURL('image/png', 1.0)
      link.click()
    } catch (err) {
      console.error('Failed to export card:', err)
    } finally {
      setIsDownloading(false)
    }
  }, [name])

  const handleShare = useCallback(() => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(TWEET_TEXT)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }, [])

  const handleCopyTitle = useCallback(() => {
    if (!title) return
    navigator.clipboard?.writeText(title).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    })
  }, [title])

  return (
    <div className="relative min-h-screen">
      <Background />

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-signal-teal to-signal-violet text-xs font-bold text-ink-950">
              HH
            </div>
            <span className="font-display text-sm font-semibold tracking-tight sm:text-base">
              HH Goa <span className="text-gradient">2026</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-sand-200/60 transition hover:bg-white/5 hover:text-white sm:flex"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <button
              onClick={() => setIsLight((v) => !v)}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-sand-200/60 transition hover:bg-white/5 hover:text-white"
            >
              {isLight ? <FiMoon /> : <FiSun />}
            </button>
            <button
              onClick={scrollToForm}
              className="rounded-lg bg-gradient-to-r from-signal-teal to-signal-violet px-4 py-2 font-mono text-xs font-semibold text-ink-950 transition hover:opacity-90"
            >
              Get ID
            </button>
          </div>
        </div>
      </header>

      <main>
        <Hero onCtaClick={scrollToForm} />

        {/* Builder Section */}
        <section ref={formSectionRef} id="build" className="relative mx-auto max-w-6xl px-6 pb-32 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-teal">
              Build Your Badge
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
              Two steps. One legendary ID.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-sand-200/60">
              Fill in your details on the left, watch your card come alive on the right.
            </p>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
            {/* Left: form */}
            <div className="glass rounded-3xl p-6 sm:p-8">
              <UploadForm
                name={name}
                setName={setName}
                stack={stack}
                setStack={setStack}
                photo={photo}
                setPhoto={setPhoto}
                zoom={zoom}
                setZoom={setZoom}
                onGenerateTitle={handleGenerateTitle}
                isGenerating={isGenerating}
              />
            </div>

            {/* Right: live preview */}
            <div className="relative flex flex-col items-center">
              <div className="relative w-full">
                <Confetti active={showConfetti} />
                <BuilderCard
                  ref={cardRef}
                  name={name}
                  stack={stack}
                  title={title}
                  photo={photo}
                  zoom={zoom}
                  quote={quote}
                  cardNumber={cardNumber}
                />
              </div>

              <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
                <div className="flex gap-3">
                  <Button
                    onClick={handleDownload}
                    icon={FiDownload}
                    disabled={!name.trim() || !title || isDownloading}
                    className="flex-1"
                  >
                    {isDownloading ? 'Exporting…' : 'Download PNG'}
                  </Button>
                  <Button
                    onClick={handleShare}
                    icon={FaXTwitter}
                    variant="secondary"
                    className="flex-1"
                  >
                    Share
                  </Button>
                </div>
                <button
                  onClick={handleCopyTitle}
                  disabled={!title}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 font-mono text-xs text-sand-200/60 transition hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="flex items-center gap-2 text-signal-teal"
                      >
                        <FiCheck /> Copied title
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="flex items-center gap-2"
                      >
                        <FiCopy /> Copy builder title
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee strip */}
        <section className="relative overflow-hidden border-y border-white/5 py-4">
          <div className="flex w-max animate-marquee gap-10 font-mono text-sm uppercase tracking-widest text-sand-200/25">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-10">
                {['#FrameInGoa', 'HH Goa 2026', 'Ship Fast', 'Build Loud', 'Beach & Bytes', 'Deploy or Die'].map(
                  (t) => (
                    <span key={t} className="flex items-center gap-10">
                      {t} <FiZap className="text-signal-teal/40" />
                    </span>
                  )
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="relative mx-auto max-w-6xl px-6 py-12 text-center">
          <p className="font-mono text-xs text-sand-200/30">
            Built with 💚 for Hackers House Goa 2026 · Not an official production dependency of chaos.
          </p>
        </footer>
      </main>
    </div>
  )
}
