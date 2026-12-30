import { profile } from '../data/profile'
import { scenes } from '../data/scenes'
import { useArchive } from '../context/ArchiveContext'
import { useSound } from '../hooks/useSound'

export function HallOverlay() {
  const { goTo, soundOn } = useArchive()
  const play = useSound(soundOn)

  return (
    <div className="hall-editorial interactive">
      <p className="scene-eyebrow">02 // Archive Hall</p>
      <h1 className="scene-mega">{profile.systemName}</h1>
      <p style={{ fontSize: '0.96rem', lineHeight: 1.55, color: 'var(--ink-soft)', margin: '12px 0 0' }}>
        {profile.tagline}
      </p>

      <div className="hall-index">
        {scenes
          .filter((s) => s.id !== 'hall')
          .map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                play('click')
                goTo(s.id)
              }}
            >
              <span className="idx">{s.num}</span>
              <span>{s.label}</span>
            </button>
          ))}
      </div>
    </div>
  )
}
