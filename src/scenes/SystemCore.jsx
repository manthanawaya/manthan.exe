import { useState } from 'react'
import { allSkills, skillCategories } from '../data/skills'
import { KineticText } from '../components/KineticText'

export function SystemCore({ activeSkillId, onSelectSkill }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const active = allSkills.find((s) => s.id === activeSkillId) || allSkills[0]

  return (
    <>
      <div className="placard-bar interactive">
        <div className="placard-title-group">
          <span className="placard-num">05</span>
          <div>
            <h2 className="placard-heading">
              <KineticText text="System Core" />
            </h2>
            <p className="placard-sub">
              {active
                ? `${active.name} — ${active.note}`
                : 'Click any orbiting node in the sculpture to inspect it.'}
            </p>
          </div>
        </div>

        <div className="placard-actions">
          <button
            type="button"
            className="type-link ultramarine"
            onClick={() => setDrawerOpen(true)}
          >
            Explore All ({allSkills.length}) +
          </button>
        </div>
      </div>

      {drawerOpen ? (
        <div className="monograph-backdrop interactive" onClick={() => setDrawerOpen(false)}>
          <div className="monograph-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--ultramarine)' }}>
                05 // SYSTEM CORE INDEX
              </span>
              <button type="button" className="type-link" onClick={() => setDrawerOpen(false)}>
                Close ×
              </button>
            </div>
            <h2 className="display" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', margin: '14px 0 8px' }}>
              Technologies
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', margin: '0 0 22px' }}>
              Languages, web tools, and libraries used across coursework and builds — listed honestly
              without percentages.
            </p>

            {skillCategories.map((cat) => (
              <div key={cat.id} style={{ marginBottom: 24 }}>
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--vermilion)', marginBottom: 8 }}>
                  {cat.name.toUpperCase()}
                </div>
                <ul className="folio-list">
                  {cat.items.map((item) => (
                    <li
                      key={item.id}
                      style={{ flexDirection: 'column', alignItems: 'flex-start', cursor: 'pointer' }}
                      onClick={() => onSelectSkill(item.id)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                        <strong style={{ color: active?.id === item.id ? 'var(--ultramarine)' : 'var(--ink)' }}>
                          {item.name}
                        </strong>
                        <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--ink-mute)' }}>
                          {item.projects.length ? item.projects.join(' · ') : 'Explored'}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', marginTop: 2 }}>
                        {item.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}
