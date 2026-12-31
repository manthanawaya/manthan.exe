import { HallOverlay } from './HallOverlay'
import { CorruptedLab } from './CorruptedLab'
import { SystemCore } from './SystemCore'
import { MemoryVault } from './MemoryVault'
import { ExitProtocol } from './ExitProtocol'
import { ManOS } from '../components/ManOS'
import { useArchive } from '../context/ArchiveContext'
import { scenes } from '../data/scenes'
import { useSound } from '../hooks/useSound'

export function MobileArchive({ activeSkillId, onSelectSkill, activeMemoryId, onSelectMemory }) {
  const { scene, goTo, soundOn } = useArchive()
  const play = useSound(soundOn)
  const index = scenes.findIndex((s) => s.id === scene)
  const prev = index > 0 ? scenes[index - 1] : null
  const next = index >= 0 && index < scenes.length - 1 ? scenes[index + 1] : null

  const go = (id) => {
    if (!id) return
    play('click')
    goTo(id)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <>
      <div className="mobile-archive-wrap">
        {scene === 'hall' && <HallOverlay />}
        {scene === 'about' && (
          <div>
            <p className="scene-eyebrow" style={{ color: '#F05A3C' }}>
              03 // Personal Archive
            </p>
            <h2 className="scene-mega" style={{ marginBottom: 18 }}>
              MAN.OS
            </h2>
            <ManOS active />
          </div>
        )}
        {scene === 'projects' && <CorruptedLab />}
        {scene === 'skills' && (
          <SystemCore activeSkillId={activeSkillId} onSelectSkill={onSelectSkill} />
        )}
        {scene === 'journey' && (
          <MemoryVault activeMemoryId={activeMemoryId} onSelectMemory={onSelectMemory} />
        )}
        {scene === 'contact' && <ExitProtocol />}
      </div>

      <nav className="mobile-room-nav" aria-label="Room navigation">
        <button type="button" disabled={!prev} onClick={() => go(prev?.id)}>
          ← {prev ? prev.label : 'Prev'}
        </button>
        <span className="mobile-room-count" aria-hidden="true">
          {index + 1} / {scenes.length}
        </span>
        <button type="button" disabled={!next} onClick={() => go(next?.id)}>
          {next ? next.label : 'Next'} →
        </button>
      </nav>
    </>
  )
}
