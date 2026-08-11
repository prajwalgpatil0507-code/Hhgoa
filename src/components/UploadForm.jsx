import React, { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiUploadCloud,
  FiUser,
  FiCode,
  FiZap,
  FiRefreshCw,
  FiImage,
  FiTrash2,
} from 'react-icons/fi'
import Button from './Button.jsx'
import { STACK_SUGGESTIONS } from '../utils/titles.js'

const fieldVariants = {
  hidden: { opacity: 0, y: 18 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function UploadForm({
  name,
  setName,
  stack,
  setStack,
  photo,
  setPhoto,
  zoom,
  setZoom,
  onGenerateTitle,
  isGenerating,
}) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')

  const acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/heic', 'image/heif']

  const readFile = useCallback(
    (file) => {
      if (!file) return
      const isAccepted =
        acceptedTypes.includes(file.type) || /\.(jpe?g|png|heic|heif)$/i.test(file.name)
      if (!isAccepted) {
        setError('Please upload a JPG, PNG, JPEG or HEIC file.')
        return
      }
      setError('')
      const reader = new FileReader()
      reader.onload = (e) => {
        setPhoto(e.target.result)
        setZoom(1)
      }
      reader.readAsDataURL(file)
    },
    [setPhoto, setZoom]
  )

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files?.[0]
      readFile(file)
    },
    [readFile]
  )

  return (
    <div className="grid gap-6">
      {/* Upload zone */}
      <motion.div custom={0} variants={fieldVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <label className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sand-200/50">
          <FiImage /> Your photo
        </label>
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`glass group relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors duration-200 ${
            isDragging ? 'border-signal-teal bg-signal-teal/5' : 'border-white/10 hover:border-signal-violet/50'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.heic,.heif,image/jpeg,image/png,image/heic,image/heif"
            onChange={(e) => readFile(e.target.files?.[0])}
          />

          {photo ? (
            <div className="flex w-full flex-col items-center gap-4">
              <div className="relative h-28 w-28 overflow-hidden rounded-full ring-2 ring-signal-teal/60 shadow-glow-teal">
                <img
                  src={photo}
                  alt="Uploaded preview"
                  className="h-full w-full object-cover"
                  style={{ transform: `scale(${zoom})` }}
                />
              </div>
              <div className="flex w-full max-w-xs items-center gap-3" onClick={(e) => e.stopPropagation()}>
                <span className="font-mono text-[10px] uppercase text-sand-200/40">Zoom</span>
                <input
                  type="range"
                  min="1"
                  max="2.2"
                  step="0.01"
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-signal-teal"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    inputRef.current?.click()
                  }}
                  className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-sand-200/70 transition hover:bg-white/10"
                >
                  Replace
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setPhoto(null)
                    setZoom(1)
                  }}
                  className="flex items-center gap-1 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-signal-coral transition hover:bg-signal-coral/10"
                >
                  <FiTrash2 /> Remove
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-2xl text-signal-teal transition-transform group-hover:scale-110">
                <FiUploadCloud />
              </div>
              <p className="text-sm text-sand-200/80">
                <span className="font-medium text-white">Click to upload</span> or drag and drop
              </p>
              <p className="font-mono text-[11px] text-sand-200/40">JPG · PNG · JPEG · HEIC</p>
            </>
          )}
        </div>
        {error && <p className="mt-2 text-xs text-signal-coral">{error}</p>}
      </motion.div>

      {/* Name */}
      <motion.div custom={1} variants={fieldVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <label className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sand-200/50">
          <FiUser /> Name
        </label>
        <input
          type="text"
          value={name}
          maxLength={32}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aanya Rao"
          className="glass w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-sand-200/30 outline-none transition focus:border-signal-teal/60"
        />
      </motion.div>

      {/* Stack */}
      <motion.div custom={2} variants={fieldVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <label className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sand-200/50">
          <FiCode /> Stack / role
        </label>
        <input
          list="stack-suggestions"
          type="text"
          value={stack}
          maxLength={28}
          onChange={(e) => setStack(e.target.value)}
          placeholder="e.g. AI Engineer"
          className="glass w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-sand-200/30 outline-none transition focus:border-signal-violet/60"
        />
        <datalist id="stack-suggestions">
          {STACK_SUGGESTIONS.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
        <div className="mt-3 flex flex-wrap gap-2">
          {STACK_SUGGESTIONS.slice(0, 6).map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setStack(s)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                stack === s
                  ? 'border-signal-teal/60 bg-signal-teal/10 text-signal-teal'
                  : 'border-white/10 text-sand-200/60 hover:border-white/25 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Generate */}
      <motion.div custom={3} variants={fieldVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <Button
          onClick={onGenerateTitle}
          icon={isGenerating ? FiRefreshCw : FiZap}
          className="w-full"
          disabled={!name.trim() || !stack.trim()}
        >
          <span className={isGenerating ? 'animate-spin inline-block' : ''} style={{ display: 'none' }} />
          {isGenerating ? 'Generating…' : 'Generate builder title'}
        </Button>
        {(!name.trim() || !stack.trim()) && (
          <p className="mt-2 text-center font-mono text-[11px] text-sand-200/35">
            Add your name and stack to unlock the generator
          </p>
        )}
      </motion.div>
    </div>
  )
}
