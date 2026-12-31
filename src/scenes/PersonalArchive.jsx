import { profile } from '../data/profile'
import { useArchive } from '../context/ArchiveContext'
import { useSound } from '../hooks/useSound'
import { KineticText } from '../components/KineticText'

export function PersonalArchive() {
  const { pcFocused, setPcFocused, soundOn } = useArchive()
  const play = useSound(soundOn)

  return (
    <div className="placard-bar interactive">
      <div className="placard-title-group">
        <span className="placard-num" style={{ color: '#F05A3C' }}>03</span>
        <div>
          <h2 className="placard-heading">
            <KineticText text="MAN.OS" />
          </h2>
          <p className="placard-sub">
            {pcFocused
              ? 'Inside the workstation — click any directory icon on the CRT screen.'
              : `${profile.name}'s interactive studio desktop. Click the monitor to zoom in.`}
          </p>
        </div>
      </div>

      <div className="placard-actions">
        <button
          type="button"
          className={`type-link ${pcFocused ? 'vermilion' : 'ultramarine'}`}
          onClick={() => {
            play('click')
            setPcFocused(!pcFocused)
          }}
        >
          {pcFocused ? '← Step Back' : 'Zoom to Screen →'}
        </button>
      </div>
    </div>
  )
}
