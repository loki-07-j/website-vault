import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

interface VaultContextType {
  isUnlocked: boolean
  unlock: () => void
  reset: () => void
}

const VaultContext = createContext<VaultContextType | null>(null)

const VAULT_KEY = 'vault_unlocked'

export function VaultProvider({ children }: { children: ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(VAULT_KEY) === 'true'
    } catch {
      return false
    }
  })

  const unlock = () => {
    setIsUnlocked(true)
    try { sessionStorage.setItem(VAULT_KEY, 'true') } catch {}
  }

  const reset = () => {
    setIsUnlocked(false)
    try { sessionStorage.removeItem(VAULT_KEY) } catch {}
  }

  return (
    <VaultContext.Provider value={{ isUnlocked, unlock, reset }}>
      {children}
    </VaultContext.Provider>
  )
}

export function useVault() {
  const ctx = useContext(VaultContext)
  if (!ctx) throw new Error('useVault must be used within VaultProvider')
  return ctx
}
