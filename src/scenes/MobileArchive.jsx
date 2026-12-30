import { HallOverlay } from './HallOverlay'
import { CorruptedLab } from './CorruptedLab'
import { SystemCore } from './SystemCore'
import { MemoryVault } from './MemoryVault'
import { ExitProtocol } from './ExitProtocol'
import { ManOS } from '../components/ManOS'
import { useArchive } from '../context/ArchiveContext'

export function MobileArchive({ activeSkillId, onSelectSkill, activeMemoryId, onSelectMemory }) {
  const { scene } = useArchive()
  return (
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
          <div style={{ overflowX: 'auto' }}>
            <ManOS active />
          </div>
        </div>
      )}
      {scene === 'projects' && <CorruptedLab />}
      {scene === 'skills' && <SystemCore activeSkillId={activeSkillId} onSelectSkill={onSelectSkill} />}
      {scene === 'journey' && <MemoryVault activeMemoryId={activeMemoryId} onSelectMemory={onSelectMemory} />}
      {scene === 'contact' && <ExitProtocol />}
    </div>
  )
}
