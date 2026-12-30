import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { HallOverlay } from '../scenes/HallOverlay'
import { PersonalArchive } from '../scenes/PersonalArchive'
import { CorruptedLab } from '../scenes/CorruptedLab'
import { SystemCore } from '../scenes/SystemCore'
import { MemoryVault } from '../scenes/MemoryVault'
import { ExitProtocol } from '../scenes/ExitProtocol'
import { useArchive } from '../context/ArchiveContext'
import { usePrefersReducedMotion } from '../hooks/useMedia'

export function SceneManager() {
  const { scene } = useArchive()
  const root = useRef(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (!root.current || reduced) return
      gsap.fromTo(
        root.current,
        { opacity: 0.2, filter: 'skewX(8deg) brightness(1.4)' },
        { opacity: 1, filter: 'skewX(0deg) brightness(1)', duration: 0.45, ease: 'power2.out' },
      )
    },
    { dependencies: [scene, reduced] },
  )

  return (
    <div className="overlay-panel" ref={root}>
      {scene === 'hall' && <HallOverlay />}
      {scene === 'about' && <PersonalArchive />}
      {scene === 'projects' && <CorruptedLab />}
      {scene === 'skills' && <SystemCore />}
      {scene === 'journey' && <MemoryVault />}
      {scene === 'contact' && <ExitProtocol />}
    </div>
  )
}
