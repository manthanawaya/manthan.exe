const COLORS = ['#3155E7', '#F05A3C', '#D4E548', '#E78AB6', '#202126', '#F2EFE7']

export function fireConfetti(x, y, count = 22) {
  if (typeof document === 'undefined') return
  const originX = x ?? window.innerWidth / 2
  const originY = y ?? window.innerHeight / 2

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div')
    el.className = 'confetti-dot'
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4
    const dist = 70 + Math.random() * 140
    el.style.left = `${originX}px`
    el.style.top = `${originY}px`
    el.style.background = COLORS[i % COLORS.length]
    el.style.borderRadius = i % 3 === 0 ? '99px' : '2px'
    el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`)
    el.style.setProperty('--ty', `${Math.sin(angle) * dist - 40}px`)
    document.body.appendChild(el)
    setTimeout(() => el.remove(), 900)
  }
}
