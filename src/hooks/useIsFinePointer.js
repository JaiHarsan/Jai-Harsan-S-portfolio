import { useEffect, useState } from 'react'

/**
 * Returns true only on devices with a fine pointer (mouse/trackpad) and hover support.
 */
export function useIsFinePointer() {
  const [isFine, setIsFine] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine) and (hover: hover)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)')
    const handleChange = (event) => setIsFine(event.matches)

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return isFine
}
