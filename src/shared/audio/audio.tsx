import { createContext, useContext, useState, type ReactNode } from 'react'

const key = 'ribbon404:audio:muted'
const AudioContext = createContext({ muted: false, toggleMute: () => {} })

export function AudioProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(() => {
    try { return localStorage.getItem(key) === 'true' } catch { return false }
  })
  function toggleMute() {
    setMuted(!muted)
    try { localStorage.setItem(key, String(!muted)) } catch { /* Keep the session preference. */ }
  }
  return <AudioContext.Provider value={{ muted, toggleMute }}>{children}</AudioContext.Provider>
}

export const useAudio = () => useContext(AudioContext)
