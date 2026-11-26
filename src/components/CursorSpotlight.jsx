import { useEffect, useRef } from 'react'
import { useIsFinePointer } from '../hooks/useIsFinePointer'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Subtle radial spotlight that smoothly follows pointer coordinates across the page.
 */
export function CursorSpotlight() {
  const isFinePointer = useIsFinePointer()
  const reducedMotion = useReducedMotion()
  const overlayRef = useRef(null)

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return

    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.3 }
    const current = { ...target }
    let rafId = null

    const handlePointerMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
    }

    const tick = () => {
      current.x += (target.x - current.x) * 0.1
      current.y += (target.y - current.y) * 0.1

      if (overlayRef.current) {
        overlayRef.current.style.setProperty('--spot-x', `${current.x}px`)
        overlayRef.current.style.setProperty('--spot-y', `${current.y}px`)
      }

      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [isFinePointer, reducedMotion])

  if (!isFinePointer || reducedMotion) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(620px circle at var(--spot-x, 50%) var(--spot-y, 30%), rgba(59, 130, 246, 0.085), rgba(56, 189, 248, 0.03) 40%, transparent 72%)',
      }}
    />
  )
}
