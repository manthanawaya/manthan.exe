import { profile } from '../data/profile'
import { useArchive } from '../context/ArchiveContext'
import { useSound } from '../hooks/useSound'

export function PersonalArchive() {
  const { pcFocused, setPcFocused, soundOn } = useArchive()
  const play = useSound(soundOn)

  return (
    <div className="about-editorial interactive">
      <p className="scene-eyebrow" style={{ color: '#F05A3C' }}>
        03 // Personal Archive
      </p>
      <h2 className="scene-mega" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)' }}>
        MAN.OS
      </h2>
      <p style={{ fontSize: '0.92rem', lineHeight: 1.58, color: 'var(--ink-soft)', margin: '12px 0 18px' }}>
        {pcFocused
          ? 'You are zoomed into the workstation. Click any directory icon inside the CRT screen.'
          : `Click the vintage CRT monitor to zoom into ${profile.name}'s interactive workstation.`}
      </p>

      <button
        type="button"
        className={`type-link ${pcFocused ? 'vermilion' : 'ultramarine'}`}
        onClick={() => {
          play('click')
          setPcFocused(!pcFocused)
        }}
      >
        {pcFocused ? '← Step Back from Monitor' : 'Focus Computer Screen →'}
      </button>
    </div>
  )
}
