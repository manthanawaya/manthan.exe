import { allSkills, skillCategories } from '../data/skills'

export function SystemCore({ activeSkillId, onSelectSkill }) {
  const active = allSkills.find((s) => s.id === activeSkillId) || allSkills[0]

  return (
    <div className="core-editorial interactive">
      <p className="scene-eyebrow">05 // System Core</p>
      <h2 className="scene-mega">Stack</h2>
      <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '10px 0 0' }}>
        Technologies explored across coursework and projects — honestly listed, without percentages.
      </p>

      {active ? (
        <div className="core-active-readout">
          <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--vermilion)', textTransform: 'uppercase' }}>
            {active.category}
          </div>
          <div className="display" style={{ fontSize: '1.6rem', margin: '4px 0 6px' }}>
            {active.name}
          </div>
          <p style={{ fontSize: '0.88rem', lineHeight: 1.5, margin: 0 }}>{active.note}</p>
          <p className="mono" style={{ fontSize: '0.68rem', color: 'var(--ultramarine)', margin: '8px 0 0' }}>
            {active.projects.length ? `Seen in: ${active.projects.join(' · ')}` : 'Coursework / personal exploration'}
          </p>
        </div>
      ) : null}

      {skillCategories.map((cat) => (
        <div key={cat.id} style={{ marginBottom: 16 }}>
          <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--ink-mute)', marginBottom: 6, textTransform: 'uppercase' }}>
            {cat.name}
          </div>
          <div className="core-word-cloud">
            {cat.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`core-word-btn ${active?.id === item.id ? 'active' : ''}`}
                onClick={() => onSelectSkill(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
