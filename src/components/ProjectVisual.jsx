import { useEffect, useState } from 'react'

const ASCII_ART = [
  ` .:-=+*#%@   MANTHAN
 *#%@%#*+=   ARCHIVE
 %@#++#@%#   RENDER
 *#%@%#*+=   LIVE.PY`,
  ` -=+*#%@%=   MANTHAN
 +%@%#**=+   ARCHIVE
 @#%+=+%#@   RENDER
 +%@%#**=+   LIVE.PY`,
]

function AsciiDiagram() {
  const [f, setF] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setF((n) => (n + 1) % ASCII_ART.length), 500)
    return () => clearInterval(id)
  }, [])
  return (
    <div style={{ height: '100%', display: 'grid', placeItems: 'center', background: '#F2EFE7' }}>
      <pre className="mono" style={{ fontSize: '0.82rem', color: '#202126', lineHeight: 1.5, margin: 0 }}>
        {ASCII_ART[f]}
      </pre>
    </div>
  )
}

export function ProjectVisual({ type }) {
  if (type === 'warehouse') {
    return (
      <div className="visual-frame" aria-hidden="true">
        <svg viewBox="0 0 400 180" width="100%" height="100%">
          <rect width="400" height="180" fill="#F2EFE7" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${26 + i * 74} 28)`}>
              <rect width="58" height="124" fill="#eae5d9" stroke="#202126" strokeWidth="1.5" />
              <rect x="8" y="14" width="42" height="24" fill="#3155E7" opacity={0.2 + (i % 3) * 0.25} />
              <rect x="8" y="50" width="42" height="24" fill={i === 2 ? '#F05A3C' : '#202126'} />
              <rect x="8" y="86" width="42" height="24" fill={i % 2 === 0 ? '#D4E548' : '#E78AB6'} />
            </g>
          ))}
          <line x1="0" y1="90" x2="400" y2="90" stroke="#F05A3C" strokeWidth="2">
            <animate attributeName="y1" values="28;150;28" dur="4s" repeatCount="indefinite" />
            <animate attributeName="y2" values="28;150;28" dur="4s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>
    )
  }

  if (type === 'vision') {
    return (
      <div className="visual-frame" aria-hidden="true">
        <svg viewBox="0 0 400 180" width="100%" height="100%">
          <rect width="400" height="180" fill="#F2EFE7" />
          <circle cx="200" cy="90" r="62" fill="#E78AB6" opacity="0.32" />
          <circle cx="200" cy="90" r="46" fill="none" stroke="#3155E7" strokeWidth="2" strokeDasharray="8 6">
            <animateTransform attributeName="transform" type="rotate" from="0 200 90" to="360 200 90" dur="10s" repeatCount="indefinite" />
          </circle>
          {[
            [200, 122],
            [176, 98],
            [184, 62],
            [200, 52],
            [216, 60],
            [228, 92],
          ].map(([x, y], i) => (
            <g key={i}>
              <line x1="200" y1="122" x2={x} y2={y} stroke="#202126" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="5" fill={i === 0 ? '#F05A3C' : '#3155E7'} />
            </g>
          ))}
        </svg>
      </div>
    )
  }

  if (type === 'arcade') {
    return (
      <div className="visual-frame" aria-hidden="true">
        <svg viewBox="0 0 400 180" width="100%" height="100%">
          <rect width="400" height="180" fill="#F2EFE7" />
          <rect x="135" y="18" width="130" height="144" fill="#202126" />
          <rect x="148" y="32" width="104" height="66" fill="#F2EFE7" />
          <circle cx="200" cy="64" r="18" fill="#F05A3C">
            <animate attributeName="cx" values="174;226;174" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="174" cy="126" r="11" fill="#D4E548" />
          <rect x="198" y="116" width="42" height="18" fill="#E78AB6" />
        </svg>
      </div>
    )
  }

  if (type === 'hologram') {
    return (
      <div className="visual-frame" aria-hidden="true">
        <svg viewBox="0 0 400 180" width="100%" height="100%">
          <rect width="400" height="180" fill="#F2EFE7" />
          <polygon points="200,24 276,144 124,144" fill="#3155E7" opacity="0.88" />
          <circle cx="200" cy="96" r="24" fill="#D4E548" />
          <line x1="60" y1="144" x2="340" y2="144" stroke="#202126" strokeWidth="2" />
        </svg>
      </div>
    )
  }

  if (type === 'media') {
    return (
      <div className="visual-frame" aria-hidden="true">
        <svg viewBox="0 0 400 180" width="100%" height="100%">
          <rect width="400" height="180" fill="#F2EFE7" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${66 + i * 96} 32)`}>
              <rect width="74" height="116" fill={['#3155E7', '#F05A3C', '#202126'][i]} />
              <circle cx="37" cy="48" r="18" fill="#F2EFE7" />
              <rect x="14" y="84" width="46" height="8" fill="#D4E548" />
            </g>
          ))}
        </svg>
      </div>
    )
  }

  return (
    <div className="visual-frame" aria-hidden="true">
      <AsciiDiagram />
    </div>
  )
}
