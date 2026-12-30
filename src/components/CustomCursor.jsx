import { useEffect, useRef } from 'react'
import { useIsMobile } from '../hooks/useMedia'

export function CustomCursor() {
  const ref = useRef(null)
  const mobile = useIsMobile()

  useEffect(() => {
    if (mobile) return undefined
    document.body.classList.add('has-custom-cursor')
    const el = ref.current
    const move = (e) => {
      if (!el) return
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
      const hit = e.target instanceof Element && e.target.closest('button, a, input, .vault-row')
      el.classList.toggle('active', Boolean(hit))
    }
    window.addEventListener('pointermove', move)
    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
    }
  }, [mobile])

  if (mobile) return null
  return <div ref={ref} className="cursor-ring" aria-hidden="true" />
}
