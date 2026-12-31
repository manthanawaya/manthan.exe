import { profile } from '../data/profile'
import { scenes } from '../data/scenes'
import { useArchive } from '../context/ArchiveContext'
import { useSound } from '../hooks/useSound'
import { KineticText } from '../components/KineticText'

export function HallOverlay() {
  const { goTo, soundOn } = useArchive()
  const play = useSound(soundOn)

  return (
    <div className="placard-bar interactive">
      <div className="placard-title-group">
        <span className="placard-num">02</span>
        <div>
          <h1 className="placard-heading">
            <KineticText text={profile.systemName} />
          </h1>
          <p className="placard-sub">{profile.tagline}</p>
        </div>
      </div>

      <div className="placard-actions">
        {scenes
          .filter((s) => s.id !== 'hall')
          .map((s) => (
            <button
              key={s.id}
              type="button"
              className="placard-link"
              onClick={() => {
                play('click')
                goTo(s.id)
              }}
            >
              <span className="num">{s.num}</span> {s.label}
            </button>
          ))}
      </div>
    </div>
  )
}
