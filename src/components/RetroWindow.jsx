import { useRef, useState } from 'react'

export function RetroWindow({ title, children, onClose, initial = { x: 48, y: 48 }, z }) {
  const [pos, setPos] = useState(initial)
  const [min, setMin] = useState(false)
  const drag = useRef(null)

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!drag.current) return
    setPos({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y })
  }

  const onPointerUp = () => {
    drag.current = null
  }

  return (
    <article
      className="win"
      style={{
        left: pos.x,
        top: pos.y,
        zIndex: z || 2,
        display: min ? 'none' : 'block',
      }}
    >
      <header
        className="win-bar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <span>{title}</span>
        <div className="win-btns">
          <button type="button" aria-label="Minimize" onClick={() => setMin(true)} />
          <button type="button" className="close" aria-label="Close" onClick={onClose} />
        </div>
      </header>
      <div className="win-body">{children}</div>
      {min ? null : null}
    </article>
  )
}
