export function MarqueeBand({ items, variant = 'lime' }) {
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div className={`marquee-band ${variant}`} aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`}>★ {text}</span>
        ))}
      </div>
    </div>
  )
}
