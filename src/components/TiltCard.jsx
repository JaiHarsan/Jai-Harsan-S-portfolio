import { useRef } from 'react'
import { useIsFinePointer } from '../hooks/useIsFinePointer'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Interactive card with subtle 3D perspective tilt and cursor-responsive surface lighting.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 4.5,
  dataCursor = 'card',
  onClick,
  ...props
}) {
  const cardRef = useRef(null)
  const isFinePointer = useIsFinePointer()
  const reducedMotion = useReducedMotion()

  const handlePointerMove = (e) => {
    if (!isFinePointer || reducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    const rotateY = (px - 0.5) * (maxTilt * 2)
    const rotateX = (0.5 - py) * (maxTilt * 2)

    cardRef.current.style.setProperty('--mx', `${x}px`)
    cardRef.current.style.setProperty('--my', `${y}px`)
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`
  }

  const handlePointerLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)'
  }

  return (
    <div
      ref={cardRef}
      data-cursor={dataCursor}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-[#26364D] bg-[#162238]/90 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-[#3B82F6]/60 hover:shadow-[0_20px_40px_-15px_rgba(11,17,32,0.85)] ${className}`}
      {...props}
    >
      {/* Cursor-responsive subtle border & surface glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.12), transparent 65%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
