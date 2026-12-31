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
  const [gyroEnabled, setGyroEnabled] = useState(false)
  const touchStartY = useRef(null)
  const touchStartX = useRef(null)

  const toggleGyro = async () => {
    if (gyroEnabled) {
      setGyroEnabled(false)
      return
    }
    try {
      // iOS 13+ requires explicit permission prompt inside a user tap handler
      if (
        typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function'
      ) {
        const res = await DeviceOrientationEvent.requestPermission()
        if (res === 'granted') setGyroEnabled(true)
      } else {
        setGyroEnabled(true)
      }
    } catch {
      setGyroEnabled(false)
    }
  }

  useEffect(() => {
    const cores = navigator.hardwareConcurrency || 4
    const mem = navigator.deviceMemory || 4
    if (cores <= 4 && mem <= 4) setLowPower(true)
  }, [setLowPower])

  useEffect(() => {
    document.body.classList.toggle('mobile-mode', false)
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
      if (activeProject || pcFocused) return
      const insideScrollable =
        e.target instanceof Element &&
        e.target.closest('.core-editorial, .vault-editorial, .folio-content, .monograph-sheet, .manos-viewer')
      if (insideScrollable) return
      if (Math.abs(e.deltaY) < 28) return
      stepScene(e.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => window.removeEventListener('wheel', onWheel)
  }, [booted, mobile, activeProject, pcFocused, stepScene])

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

  // Touch swipe up/down smoothly navigates sections on phones & tablets
  useEffect(() => {
    if (!booted || !mobile) return undefined
    const onTouchStart = (e) => {
      if (activeProject || pcFocused) return
      const insideScrollable =
        e.target instanceof Element &&
        e.target.closest('.monograph-sheet, .manos-viewer, .placard-actions, .exh-nav, input')
      if (insideScrollable) return
      const t = e.touches?.[0]
      if (!t) return
      touchStartY.current = t.clientY
      touchStartX.current = t.clientX
    }

    const onTouchEnd = (e) => {
      if (touchStartY.current == null || activeProject || pcFocused) return
      const t = e.changedTouches?.[0]
      if (!t) {
        touchStartY.current = null
        return
      }
      const dy = touchStartY.current - t.clientY
      const dx = Math.abs(touchStartX.current - t.clientX)
      touchStartY.current = null
      touchStartX.current = null
      // Only trigger room change on deliberate vertical swipe (keeps horizontal finger-pan free!)
      if (Math.abs(dy) > 64 && Math.abs(dy) > dx * 1.35) {
        stepScene(dy > 0 ? 1 : -1)
      }
    }

    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [booted, mobile, activeProject, pcFocused, stepScene])

  useEffect(() => {
    if (!booted || reduced || !overlayRef.current) return
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0.15, y: 12 },
      { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' },
    )
  }, [booted, scene, reduced])

  const skip3d = reduced

  return (
    <div className={`app-shell ${mobile ? 'is-mobile' : ''}`}>
      {!mobile && <div className="paper-grain" aria-hidden="true" />}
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
          <Navigation mobile={mobile} gyroEnabled={gyroEnabled} onToggleGyro={toggleGyro} />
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
                    mobile={mobile}
                    gyroEnabled={gyroEnabled}
                    activeSkillId={activeSkillId}
                    onSelectSkill={setActiveSkillId}
                    activeMemoryId={activeMemoryId}
                    onSelectMemory={setActiveMemoryId}
                  />
                </Suspense>
              </ErrorBoundary>

              <div className="edge-scrim-top" aria-hidden="true" />
              <div className="edge-scrim-bottom" aria-hidden="true" />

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
