import { useState } from 'react'
import { memories } from '../data/journey'
import { KineticText } from '../components/KineticText'

export function MemoryVault({ activeMemoryId, onSelectMemory }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const active = memories.find((m) => m.id === activeMemoryId) || memories[0]

  return (
    <>
      <div className="placard-bar interactive">
        <div className="placard-title-group">
          <span className="placard-num" style={{ color: '#E78AB6' }}>06</span>
          <div>
            <h2 className="placard-heading">
              <KineticText text="Memory Vault" />
            </h2>
            <p className="placard-sub">
              {active ? `${active.year} · ${active.title} — ${active.body}` : 'Select a stele in the vault.'}
            </p>
          </div>
        </div>

        <div className="placard-actions">
          <button
            type="button"
            className="type-link ultramarine"
            onClick={() => setDrawerOpen(true)}
          >
            Full Timeline ({memories.length}) +
          </button>
        </div>
      </div>

      {drawerOpen ? (
        <div className="monograph-backdrop interactive" onClick={() => setDrawerOpen(false)}>
          <div className="monograph-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--vermilion)' }}>
                06 // MEMORY VAULT
              </span>
              <button type="button" className="type-link" onClick={() => setDrawerOpen(false)}>
                Close ×
              </button>
            </div>
            <h2 className="display" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', margin: '14px 0 8px' }}>
              Journey
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', margin: '0 0 22px' }}>
              Only what actually happened — no invented awards, internships or certificates.
            </p>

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
                <div style={{ fontSize: '1.05rem', fontWeight: 700, margin: '2px 0' }}>{m.title}</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', lineHeight: 1.55 }}>{m.body}</div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}
