import { useRef } from 'react'
import { useIsFinePointer } from '../hooks/useIsFinePointer'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Wraps an interactive element with a subtle magnetic attraction toward the pointer.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  maxOffset = 8,
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null)
  const isFinePointer = useIsFinePointer()
  const reducedMotion = useReducedMotion()

  const handlePointerMove = (e) => {
    if (!isFinePointer || reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)

    const moveX = Math.max(-maxOffset, Math.min(maxOffset, relX * strength))
    const moveY = Math.max(-maxOffset, Math.min(maxOffset, relY * strength))

    ref.current.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`
  }

  const handlePointerLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'translate3d(0px, 0px, 0)'
  }

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block transition-transform duration-200 ease-out will-change-transform ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
