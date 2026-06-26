import { useState, useRef, useEffect } from 'react'
import type { KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import VaultDoor from './VaultDoor'
import { useVault } from '../../context/VaultContext'

const VAULT_CODE = '1947'

type Stage = 'welcome' | 'code' | 'unlocking' | 'done'

export default function VaultExperience() {
  const { unlock } = useVault()
  const [stage, setStage] = useState<Stage>('welcome')
  const [digits, setDigits] = useState(['', '', '', ''])
  const [error, setError] = useState(false)
  const [isDoorOpen, setIsDoorOpen] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (stage === 'code') {
      setTimeout(() => inputRefs.current[0]?.focus(), 300)
    }
  }, [stage])

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return
    const next = [...digits]
    next[index] = value.slice(-1)
    setDigits(next)
    setError(false)

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }

    if (next.every(d => d !== '') && next.join('') === VAULT_CODE) {
      setTimeout(() => triggerUnlock(), 200)
    } else if (next.every(d => d !== '') && next.join('') !== VAULT_CODE) {
      triggerError()
    }
  }

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'Enter') {
      const code = digits.join('')
      if (code.length === 4) {
        if (code === VAULT_CODE) triggerUnlock()
        else triggerError()
      }
    }
  }

  const triggerError = () => {
    setError(true)
    setTimeout(() => {
      setDigits(['', '', '', ''])
      setError(false)
      inputRefs.current[0]?.focus()
    }, 700)
  }

  const triggerUnlock = () => {
    setStage('unlocking')
    setIsDoorOpen(true)
    setTimeout(() => {
      setStage('done')
      setTimeout(() => unlock(), 600)
    }, 2200)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden" style={{ background: '#08080a' }}>
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: '#c9a84c',
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              y: [0, -80],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              delay: Math.random() * 5,
              repeat: Infinity,
              repeatDelay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />

      <AnimatePresence mode="wait">

        {/* ── WELCOME STAGE ── */}
        {stage === 'welcome' && (
          <motion.div
            key="welcome"
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            {/* Logo mark */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{
                  background: 'linear-gradient(135deg, #1a1508, #2a2010)',
                  border: '2px solid #c9a84c',
                  boxShadow: '0 0 40px rgba(201,168,76,0.3)',
                }}
              >
                <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
                  <rect x="4" y="10" width="32" height="26" rx="4" stroke="#c9a84c" strokeWidth="2"/>
                  <circle cx="20" cy="22" r="5" stroke="#c9a84c" strokeWidth="2"/>
                  <line x1="20" y1="27" x2="20" y2="32" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round"/>
                  <rect x="14" y="6" width="12" height="8" rx="3" stroke="#c9a84c" strokeWidth="2"/>
                </svg>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="section-label mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              An Independent Creator's Secret Weapon
            </motion.p>

            {/* Headline */}
            <motion.h1
              className="text-5xl md:text-7xl font-black mb-6 leading-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Website
              <br />
              <span className="gold-text">Vault</span>
            </motion.h1>

            {/* Historical quote */}
            <motion.div
              className="mb-10 space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <p className="text-vault-light text-lg leading-relaxed">
                In 1947, a nation gained independence.
              </p>
              <p className="text-vault-white text-lg leading-relaxed font-medium">
                Today, creators gain independence from building websites from scratch.
              </p>
            </motion.div>

            {/* CTA */}
            <motion.button
              className="btn-primary text-base px-10 py-4 rounded-xl"
              onClick={() => setStage('code')}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Enter the Vault
            </motion.button>

            {/* Hint */}
            <motion.p
              className="mt-4 text-vault-muted text-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Access code required
            </motion.p>
          </motion.div>
        )}

        {/* ── CODE ENTRY STAGE ── */}
        {stage === 'code' && (
          <motion.div
            key="code"
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="section-label mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Vault Access
            </motion.p>

            <motion.h2
              className="text-3xl md:text-4xl font-black mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Enter Access Code
            </motion.h2>

            <motion.p
              className="text-vault-muted text-sm mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              The year that changed everything
            </motion.p>

            {/* 4-digit input boxes */}
            <motion.div
              className="flex gap-4 mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              {digits.map((digit, i) => (
                <motion.input
                  key={i}
                  ref={el => { inputRefs.current[i] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleDigitChange(i, e.target.value)}
                  onKeyDown={e => handleKeyDown(i, e)}
                  className="w-16 h-20 text-center text-3xl font-black font-mono rounded-xl border-2 bg-vault-card outline-none transition-all duration-200"
                  style={{
                    borderColor: error ? '#ef4444' : digit ? '#c9a84c' : '#26262e',
                    color: error ? '#ef4444' : '#f0f0ec',
                    boxShadow: digit && !error ? '0 0 20px rgba(201,168,76,0.2)' : 'none',
                  }}
                  animate={error ? { x: [-8, 8, -6, 6, 0] } : {}}
                  transition={{ duration: 0.4 }}
                />
              ))}
            </motion.div>

            {/* Error message */}
            <AnimatePresence>
              {error && (
                <motion.p
                  className="text-red-400 text-sm mb-4"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  Incorrect code. Try again.
                </motion.p>
              )}
            </AnimatePresence>

            {/* Hint dots */}
            <p className="text-vault-muted text-xs">
              Hint: Year of Indian Independence
            </p>

            <button
              className="btn-ghost mt-6 text-xs"
              onClick={() => setStage('welcome')}
            >
              ← Back
            </button>
          </motion.div>
        )}

        {/* ── UNLOCKING STAGE ── */}
        {(stage === 'unlocking' || stage === 'done') && (
          <motion.div
            key="unlocking"
            className="relative z-10 flex flex-col items-center text-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="section-label mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {stage === 'done' ? 'Access Granted' : 'Unlocking...'}
            </motion.p>

            <VaultDoor isOpen={isDoorOpen} />

            <motion.div
              className="mt-10 space-y-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-2xl font-bold">
                {stage === 'done' ? '1947 gave a nation freedom.' : 'Vault Opening...'}
              </p>
              {stage === 'done' && (
                <motion.p
                  className="gold-text text-2xl font-bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Website Vault gives creators freedom.
                </motion.p>
              )}
            </motion.div>

            {/* Loading bar */}
            {stage === 'unlocking' && (
              <motion.div
                className="mt-8 w-48 h-0.5 rounded-full overflow-hidden"
                style={{ background: '#26262e' }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #8a6e2e, #c9a84c, #e8c872)' }}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
