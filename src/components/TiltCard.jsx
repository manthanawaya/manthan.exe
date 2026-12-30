import { useRef } from 'react'

export function TiltCard({ children, className = '', style = {}, onClick, type, ...rest }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 12
    const ry = (px - 0.5) * 14
    el.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
  }

  const onLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0)'
  }

  if (onClick) {
    return (
      <button
        ref={ref}
        type={type || 'button'}
        className={className}
        style={style}
        onClick={onClick}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        {...rest}
      >
        {children}
      </button>
    )
  }

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
    </div>
  )
}
