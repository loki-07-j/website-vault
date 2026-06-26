import { motion } from 'framer-motion'

interface VaultDoorProps {
  isOpen: boolean
}

export default function VaultDoor({ isOpen }: VaultDoorProps) {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto" style={{ perspective: '1200px' }}>
      {/* Vault frame / wall */}
      <div
        className="absolute inset-0 rounded-2xl border-4"
        style={{
          borderColor: '#c9a84c',
          background: 'linear-gradient(135deg, #1a1508 0%, #0f0d06 100%)',
          boxShadow: '0 0 60px rgba(201,168,76,0.2), inset 0 0 40px rgba(0,0,0,0.8)',
        }}
      />

      {/* Light bleed when open */}
      {isOpen && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            background: 'radial-gradient(ellipse at center, rgba(232,200,114,0.3) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Door panel */}
      <motion.div
        className="absolute inset-2 rounded-xl"
        style={{
          background: 'linear-gradient(160deg, #2a220a 0%, #1a1508 40%, #0f0d06 100%)',
          border: '2px solid #8a6e2e',
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
        }}
        animate={isOpen
          ? { rotateY: -120, boxShadow: '8px 0 40px rgba(0,0,0,0.8)' }
          : { rotateY: 0, boxShadow: 'none' }
        }
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Door face contents */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
          {/* Main lock dial */}
          <motion.div
            className="w-24 h-24 rounded-full border-4 flex items-center justify-center"
            style={{
              borderColor: '#c9a84c',
              background: 'radial-gradient(circle, #2a1f06 0%, #1a1304 100%)',
              boxShadow: '0 0 20px rgba(201,168,76,0.3), inset 0 0 10px rgba(0,0,0,0.5)',
            }}
            animate={isOpen ? { rotate: [0, 360, 720] } : { rotate: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          >
            {/* Dial notches */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-3 rounded-full"
                style={{
                  background: '#c9a84c',
                  transformOrigin: '50% 48px',
                  transform: `rotate(${i * 30}deg) translateX(-50%)`,
                  left: '50%',
                  top: 2,
                  opacity: 0.7,
                }}
              />
            ))}
            {/* Center hub */}
            <div
              className="w-8 h-8 rounded-full z-10"
              style={{
                background: 'radial-gradient(circle, #c9a84c 0%, #8a6e2e 100%)',
                boxShadow: '0 0 10px rgba(201,168,76,0.5)',
              }}
            />
          </motion.div>

          {/* Handle bar */}
          <div
            className="w-16 h-4 rounded-full mt-2"
            style={{
              background: 'linear-gradient(90deg, #5a4a1e, #c9a84c, #5a4a1e)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
            }}
          />

          {/* Bolt indicators */}
          <div className="flex gap-2 mt-1">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ background: isOpen ? '#22c55e' : '#c9a84c' }}
                animate={{ opacity: isOpen ? 1 : [1, 0.4, 1] }}
                transition={{ duration: 1.5, delay: i * 0.2, repeat: isOpen ? 0 : Infinity }}
              />
            ))}
          </div>

          {/* 1947 text */}
          <div
            className="font-mono text-sm tracking-widest mt-1"
            style={{ color: '#c9a84c', opacity: 0.6 }}
          >
            VAULT-1947
          </div>
        </div>

        {/* Bolt detail - top */}
        {['-top-1 left-1/2 -translate-x-1/2', '-bottom-1 left-1/2 -translate-x-1/2',
          'top-1/2 -left-1 -translate-y-1/2', 'top-1/2 -right-1 -translate-y-1/2'].map((pos, i) => (
          <div
            key={i}
            className={`absolute w-3 h-3 rounded-full ${pos}`}
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #5a4a1e)',
              boxShadow: '0 0 6px rgba(201,168,76,0.4)',
            }}
          />
        ))}
      </motion.div>

      {/* Glow ring when unlocked */}
      {isOpen && (
        <motion.div
          className="absolute -inset-4 rounded-3xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            background: 'radial-gradient(ellipse, rgba(201,168,76,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  )
}
