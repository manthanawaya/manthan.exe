import { memories } from '../data/journey'

export function MemoryVault({ activeMemoryId, onSelectMemory }) {
  return (
    <div className="vault-editorial interactive">
      <p className="scene-eyebrow" style={{ color: '#F05A3C' }}>
        06 // Memory Vault
      </p>
      <h2 className="scene-mega">Journey</h2>
      <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', margin: '10px 0 18px', lineHeight: 1.55 }}>
        Only what actually happened — no invented awards, internships or certificates.
      </p>

      <div>
        {memories.map((m, i) => (
          <div
            key={m.id}
            role="button"
            tabIndex={0}
            className={`vault-row ${activeMemoryId === m.id ? 'active' : ''}`}
            onClick={() => onSelectMemory(m.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelectMemory(m.id)
            }}
          >
            <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--ultramarine)', fontWeight: 700 }}>
              {String(i + 1).padStart(2, '0')} — {m.year}
            </div>
            <div style={{ fontSize: '1.02rem', fontWeight: 700, margin: '2px 0' }}>{m.title}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', lineHeight: 1.5 }}>{m.body}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
