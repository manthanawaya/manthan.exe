import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArchiveProvider, useArchive } from './context/ArchiveContext'
import { BootScreen } from './components/BootScreen'
import { Navigation } from './components/Navigation'
import { CustomCursor } from './components/CustomCursor'
import { ErrorBoundary } from './components/ErrorBoundary'
import { HallOverlay } from './scenes/HallOverlay'
import { PersonalArchive } from './scenes/PersonalArchive'
import { CorruptedLab } from './scenes/CorruptedLab'
import { SystemCore } from './scenes/SystemCore'
import { MemoryVault } from './scenes/MemoryVault'
import { ExitProtocol } from './scenes/ExitProtocol'
import { MobileArchive } from './scenes/MobileArchive'
import { allSkills } from './data/skills'
import { memories } from './data/journey'
import { useIsMobile, usePrefersReducedMotion } from './hooks/useMedia'

const WorldCanvas = lazy(() =>
  import('./scenes/WorldCanvas').then((m) => ({ default: m.WorldCanvas })),
)

function ArchiveApp() {
  const {
    booted,
    scene,
    goTo,
    stepScene,
    lowPower,
    setLowPower,
    activeProject,
    setActiveProject,
    pcFocused,
    setPcFocused,
    transitionTick,
  } = useArchive()
  const mobile = useIsMobile()
  const reduced = usePrefersReducedMotion()
  const overlayRef = useRef(null)
  const [activeSkillId, setActiveSkillId] = useState(allSkills[0]?.id || null)
  const [activeMemoryId, setActiveMemoryId] = useState(memories[0]?.id || null)

  useEffect(() => {
    const cores = navigator.hardwareConcurrency || 4
    const mem = navigator.deviceMemory || 4
    if (cores <= 4 && mem <= 4) setLowPower(true)
  }, [setLowPower])

  useEffect(() => {
    document.body.classList.toggle('mobile-mode', mobile)
  }, [mobile])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const map = { 1: 'hall', 2: 'about', 3: 'projects', 4: 'skills', 5: 'journey', 6: 'contact' }
      if (booted && map[e.key]) goTo(map[e.key])
      else if (e.key === 'Escape') {
        if (activeProject) setActiveProject(null)
        else if (pcFocused) setPcFocused(false)
        else goTo('hall')
      } else if (booted && e.key === 'ArrowRight') stepScene(1)
      else if (booted && e.key === 'ArrowLeft') stepScene(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [booted, goTo, stepScene, activeProject, setActiveProject, pcFocused, setPcFocused])

  useEffect(() => {
    if (!booted || mobile) return undefined
    const onWheel = (e) => {
      if (activeProject) return
      const insideScrollable =
        e.target instanceof Element &&
        e.target.closest('.core-editorial, .vault-editorial, .folio-content, .monograph-sheet')
      if (insideScrollable) return
      if (Math.abs(e.deltaY) < 28) return
      stepScene(e.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => window.removeEventListener('wheel', onWheel)
  }, [booted, mobile, activeProject, stepScene])

  useEffect(() => {
    if (!booted) return
    const titles = {
      hall: 'Manthan Awaya — Developer Portfolio | MANTHAN.EXE',
      about: 'Personal Archive',
      projects: 'Projects',
      skills: 'Skills',
      journey: 'Journey',
      contact: 'Contact',
    }
    document.title =
      scene === 'hall'
        ? titles.hall
        : `${titles[scene] || 'Portfolio'} — Manthan Awaya | MANTHAN.EXE`
  }, [booted, scene])

  useEffect(() => {
    if (!booted || reduced || !overlayRef.current) return
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0.15, y: 12 },
      { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' },
    )
  }, [booted, scene, reduced])

  const skip3d = mobile || reduced

  return (
    <div className="app-shell">
      <div className="paper-grain" aria-hidden="true" />
      <div
        key={transitionTick}
        className={`exh-transition ${transitionTick > 0 && !reduced ? 'active' : ''}`}
        aria-hidden="true"
      />
      <CustomCursor />

      {!booted ? (
        <BootScreen />
      ) : (
        <>
          <Navigation />
          {skip3d ? (
            <MobileArchive
              activeSkillId={activeSkillId}
              onSelectSkill={setActiveSkillId}
              activeMemoryId={activeMemoryId}
              onSelectMemory={setActiveMemoryId}
            />
          ) : (
            <>
              <ErrorBoundary fallbackText="3D exhibition could not start. Use the top navigation to continue.">
                <Suspense fallback={<div className="world-canvas-wrap" />}>
                  <WorldCanvas
                    lowPower={lowPower}
                    activeSkillId={activeSkillId}
                    onSelectSkill={setActiveSkillId}
                    activeMemoryId={activeMemoryId}
                    onSelectMemory={setActiveMemoryId}
                  />
                </Suspense>
              </ErrorBoundary>

              <div className="edge-scrim-top" aria-hidden="true" />
              {scene === 'projects' ? (
                <>
                  <div className="edge-scrim-left-soft" aria-hidden="true" />
                  <div className="edge-scrim-bottom" aria-hidden="true" />
                </>
              ) : (
                <div className="edge-scrim-left" aria-hidden="true" />
              )}

              <div ref={overlayRef} className="room-overlay">
                {scene === 'hall' && <HallOverlay />}
                {scene === 'about' && <PersonalArchive />}
                {scene === 'projects' && <CorruptedLab />}
                {scene === 'skills' && (
                  <SystemCore activeSkillId={activeSkillId} onSelectSkill={setActiveSkillId} />
                )}
                {scene === 'journey' && (
                  <MemoryVault activeMemoryId={activeMemoryId} onSelectMemory={setActiveMemoryId} />
                )}
                {scene === 'contact' && <ExitProtocol />}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ArchiveProvider>
      <ArchiveApp />
    </ArchiveProvider>
  )
}
