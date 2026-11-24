import { useCallback, useEffect, useState } from 'react'
import { MUSHROOMS } from './mushrooms'

const STORAGE_KEY = 'mushroom-hunt:found'
const EVENT = 'mushroom-hunt:change'

/** Map of mushroom number -> ISO timestamp when first scanned. */
export type FoundMap = Record<number, string>

function read(): FoundMap {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as unknown) : {}
    if (!parsed || typeof parsed !== 'object') return {}
    const valid: FoundMap = {}
    for (const m of MUSHROOMS) {
      const v = (parsed as Record<string, unknown>)[m.number]
      if (typeof v === 'string') valid[m.number] = v
    }
    return valid
  } catch {
    return {}
  }
}

function write(found: FoundMap) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
  window.dispatchEvent(new Event(EVENT))
}

/** Records a scan. Returns true if this mushroom is new. */
export function markFound(number: number): boolean {
  const found = read()
  if (found[number]) return false
  found[number] = new Date().toISOString()
  write(found)
  return true
}

export function resetProgress() {
  write({})
}

/**
 * Reactive view of progress stored in localStorage.
 * `ready` is false during SSR / before hydration so the UI can avoid a flash.
 */
export function useProgress() {
  const [found, setFound] = useState<FoundMap>({})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => setFound(read())
    sync()
    setReady(true)
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const reset = useCallback(() => resetProgress(), [])
  const count = Object.keys(found).length

  return {
    found,
    count,
    total: MUSHROOMS.length,
    complete: count === MUSHROOMS.length,
    ready,
    reset,
  }
}
