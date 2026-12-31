import { useCallback, useState } from 'react'

const POP_COLORS = ['#3155E7', '#F05A3C', '#D4E548', '#E78AB6', '#202126']

export function KineticText({ text, className = '', as: Tag = 'span', accentLast = null }) {
  const [lit, setLit] = useState({})

  const trigger = useCallback((idx) => {
    setLit((prev) => {
      const nextStep = ((prev[idx]?.step ?? -1) + 1) % POP_COLORS.length
      return {
        ...prev,
        [idx]: {
          color: POP_COLORS[nextStep],
          step: nextStep,
          active: true,
        },
      }
    })
    setTimeout(() => {
      setLit((prev) => {
        if (!prev[idx]) return prev
        return { ...prev, [idx]: { ...prev[idx], active: false } }
      })
    }, 340)
  }, [])

  // Split by words so words NEVER break mid-word across lines!
  const words = text.split(' ')

  return (
    <Tag className={`kinetic-text ${className}`} aria-label={text}>
      {words.map((word, wIdx) => {
        const chars = Array.from(word)
        const offset = words.slice(0, wIdx).reduce((sum, w) => sum + w.length + 1, 0)
        return (
          <span key={`${word}-${wIdx}`} className="kinetic-word">
            {chars.map((ch, cIdx) => {
              const idx = offset + cIdx
              const state = lit[idx]
              const baseColor = accentLast && idx >= accentLast.from ? accentLast.color : undefined
              return (
                <span
                  key={`${ch}-${idx}`}
                  aria-hidden="true"
                  className={`kinetic-char ${state?.active ? 'pop' : ''}`}
                  style={{ color: state?.color || baseColor }}
                  onPointerEnter={() => trigger(idx)}
                  onClick={() => trigger(idx)}
                >
                  {ch}
                </span>
              )
            })}
            {wIdx < words.length - 1 ? <span aria-hidden="true">{'\u00A0'}</span> : null}
          </span>
        )
      })}
    </Tag>
  )
}
