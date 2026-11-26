import { useEffect, useRef } from 'react'
import { useIsFinePointer } from '../hooks/useIsFinePointer'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Custom desktop cursor with a crisp center dot and smoothly interpolated outer ring.
 * Disabled automatically on touch devices or when reduced motion is preferred.
 */
export function CustomCursor() {
  const isFinePointer = useIsFinePointer()
  const reducedMotion = useReducedMotion()
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!isFinePointer || reducedMotion) {
      document.body.classList.remove('has-custom-cursor')
      return
    }

    document.body.classList.add('has-custom-cursor')

    const mouse = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let visible = false
    let cursorVariant = 'default'
    let rafId = null

    const applyVariant = (variant) => {
      if (variant === cursorVariant || !ringRef.current || !dotRef.current) return
      cursorVariant = variant

      const ringEl = ringRef.current
      const dotEl = dotRef.current
      ringEl.dataset.variant = variant
      dotEl.dataset.variant = variant
    }

    const handlePointerMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      if (!visible) {
        visible = true
        ring.x = mouse.x
        ring.y = mouse.y
        if (dotRef.current) dotRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`
      }
    }

    const handlePointerOver = (e) => {
      const target = e.target
      if (!(target instanceof Element)) return

      const interactive = target.closest('[data-cursor], button, a, input, textarea, select, [role="button"]')
      if (!interactive) {
        applyVariant('default')
        return
      }

      const explicit = interactive.getAttribute('data-cursor')
      if (explicit) {
        applyVariant(explicit)
      } else if (interactive.tagName === 'BUTTON' || interactive.getAttribute('role') === 'button') {
        applyVariant('button')
      } else if (interactive.tagName === 'A') {
        applyVariant('link')
      } else {
        applyVariant('button')
      }
    }

    const handlePointerLeave = () => {
      visible = false
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    const handlePointerDown = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = 'true'
    }

    const handlePointerUp = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = 'false'
    }

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.16
      ring.y += (mouse.y - ring.y) * 0.16

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`
      }

      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerover', handlePointerOver, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })

    rafId = window.requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerover', handlePointerOver)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [isFinePointer, reducedMotion])

  if (!isFinePointer || reducedMotion) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer smooth ring */}
      <div
        ref={ringRef}
        data-variant="default"
        data-pressed="false"
        style={{ opacity: 0 }}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-[#3B82F6]/60 transition-[width,height,border-color,background-color,opacity] duration-200 ease-out
          data-[variant=button]:h-12 data-[variant=button]:w-12 data-[variant=button]:border-[#38BDF8] data-[variant=button]:bg-[#3B82F6]/10
          data-[variant=link]:h-11 data-[variant=link]:w-11 data-[variant=link]:border-[#38BDF8]
          data-[variant=card]:h-14 data-[variant=card]:w-14 data-[variant=card]:border-[#3B82F6]/80 data-[variant=card]:bg-[#3B82F6]/5
          data-[pressed=true]:scale-90"
      />
      {/* Central precision dot */}
      <div
        ref={dotRef}
        data-variant="default"
        style={{ opacity: 0 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#38BDF8] transition-[width,height,background-color,opacity] duration-150
          data-[variant=button]:h-2 data-[variant=button]:w-2 data-[variant=button]:bg-[#F8FAFC]
          data-[variant=link]:bg-[#3B82F6]"
      />
    </div>
  )
}
