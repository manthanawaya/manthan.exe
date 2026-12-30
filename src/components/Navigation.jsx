import { scenes } from '../data/scenes'
import { useArchive } from '../context/ArchiveContext'
import { useSound } from '../hooks/useSound'

export function Navigation() {
  const { scene, goTo, stepScene, soundOn, setSoundOn, current, hoveredObject } = useArchive()
  const play = useSound(soundOn)

  return (
    <>
      <header className="exh-header">
        <button
          type="button"
          className="exh-brand"
          onClick={() => {
            play('click')
            goTo('hall')
          }}
        >
          <span className="exh-brand-dot" aria-hidden="true" />
          MANTHAN.EXE
        </button>

        <nav className="exh-nav" aria-label="Exhibition rooms">
          {scenes.map((s) => (
            <button
              key={s.id}
              type="button"
              className={scene === s.id ? 'active' : ''}
              aria-current={scene === s.id ? 'page' : undefined}
              onClick={() => {
                play('click')
                goTo(s.id)
              }}
            >
              {s.num} {s.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="exh-utility-btn"
          onClick={() => setSoundOn(!soundOn)}
          aria-pressed={soundOn}
        >
          Audio {soundOn ? 'On' : 'Off'}
        </button>
      </header>

      <div className="exh-footer-bar">
        <span>
          <strong>{current?.code}</strong>
          {' — '}
          {hoveredObject ? hoveredObject : current?.hint}
        </span>
        <div className="exh-step-links">
          <button
            type="button"
            className="exh-utility-btn"
            aria-label="Previous room"
            onClick={() => {
              play('click')
              stepScene(-1)
            }}
          >
            ← Prev
          </button>
          <button
            type="button"
            className="exh-utility-btn"
            aria-label="Next room"
            onClick={() => {
              play('click')
              stepScene(1)
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </>
  )
}
