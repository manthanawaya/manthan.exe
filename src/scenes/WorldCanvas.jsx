import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneMap } from '../data/scenes'
import { useArchive } from '../context/ArchiveContext'
import { usePrefersReducedMotion } from '../hooks/useMedia'
import { ArchiveHallRoom } from './three/ArchiveHallRoom'
import { PersonalArchiveRoom } from './three/PersonalArchiveRoom'
import { ProjectArtifactsRoom } from './three/ProjectArtifactsRoom'
import { ExitProtocolRoom, MemoryVaultRoom, SystemCoreRoom } from './three/OtherRooms'

function CameraAndAtmosphere({ reduced, mobile, gyroEnabled }) {
  const { scene: activeSceneId, pcFocused } = useArchive()
  const { camera, scene: threeScene, gl } = useThree()
  const lookCurrent = useRef(new THREE.Vector3(0.6, 2.7, -8.5))
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())
  const targetBg = useRef(new THREE.Color('#F2EFE7'))
  const targetFog = useRef(new THREE.Color('#F2EFE7'))

  // Touch-drag & gyroscope offset refs (zero React re-renders per frame!)
  const touchOffset = useRef({ x: 0, y: 0, active: false, startX: 0, startY: 0 })
  const gyroOffset = useRef({ x: 0, y: 0 })

  // Listen to finger drag directly on the WebGL canvas so visitors can orbit/peek around every room!
  useEffect(() => {
    const dom = gl.domElement
    if (!dom || reduced) return undefined

    const onStart = (e) => {
      const t = e.touches?.[0]
      if (!t) return
      touchOffset.current.active = true
      touchOffset.current.startX = t.clientX
      touchOffset.current.startY = t.clientY
    }

    const onMove = (e) => {
      if (!touchOffset.current.active) return
      const t = e.touches?.[0]
      if (!t) return
      const dx = (t.clientX - touchOffset.current.startX) / Math.max(window.innerWidth, 1)
      const dy = (t.clientY - touchOffset.current.startY) / Math.max(window.innerHeight, 1)
      touchOffset.current.x = THREE.MathUtils.clamp(-dx * 3.8, -2.6, 2.6)
      touchOffset.current.y = THREE.MathUtils.clamp(dy * 2.2, -1.2, 1.4)
    }

    const onEnd = () => {
      touchOffset.current.active = false
    }

    dom.addEventListener('touchstart', onStart, { passive: true })
    dom.addEventListener('touchmove', onMove, { passive: true })
    dom.addEventListener('touchend', onEnd, { passive: true })
    dom.addEventListener('touchcancel', onEnd, { passive: true })
    return () => {
      dom.removeEventListener('touchstart', onStart)
      dom.removeEventListener('touchmove', onMove)
      dom.removeEventListener('touchend', onEnd)
      dom.removeEventListener('touchcancel', onEnd)
    }
  }, [gl, reduced])

  // Optional gyroscope / tilt camera control on mobile devices
  useEffect(() => {
    if (!gyroEnabled || reduced) {
      gyroOffset.current.x = 0
      gyroOffset.current.y = 0
      return undefined
    }

    const onOrient = (e) => {
      if (e.gamma == null || e.beta == null) return
      const gx = THREE.MathUtils.clamp(e.gamma / 28, -1.4, 1.4)
      const gy = THREE.MathUtils.clamp((e.beta - 45) / 30, -1.0, 1.0)
      gyroOffset.current.x = gx
      gyroOffset.current.y = -gy
    }

    window.addEventListener('deviceorientation', onOrient, true)
    return () => window.removeEventListener('deviceorientation', onOrient, true)
  }, [gyroEnabled, reduced])

  useFrame((state, dt) => {
    const cfg = sceneMap[activeSceneId] || sceneMap.hall
    const clampedDt = Math.min(dt, 0.05)

    // Smooth elastic spring-back when finger lifts off
    if (!touchOffset.current.active) {
      touchOffset.current.x = THREE.MathUtils.lerp(touchOffset.current.x, 0, 0.06)
      touchOffset.current.y = THREE.MathUtils.lerp(touchOffset.current.y, 0, 0.06)
    }

    if (activeSceneId === 'about' && pcFocused) {
      targetPos.current.set(-32.25, 2.6, mobile ? 3.85 : 3.05)
      targetLook.current.set(-31.65, 2.58, -2.05)
    } else if (mobile) {
      const mobileOffsets = {
        hall: { pos: [0.6, 3.1, 21.5], look: [1.0, 2.6, -6] },
        about: { pos: [-31.8, 2.9, 6.2], look: [-31.8, 2.2, -1.8] },
        projects: { pos: [34.2, 5.4, 20.5], look: [34.2, 1.8, -2.0] },
        skills: { pos: [1.4, 4.4, -33], look: [1.4, 3.6, -52] },
        journey: { pos: [-31.2, 3.5, -35], look: [-31.2, 2.2, -52] },
        contact: { pos: [34.5, 3.8, -29], look: [34.5, 4.6, -59] },
      }
      const m = mobileOffsets[activeSceneId] || mobileOffsets.hall
      targetPos.current.set(...m.pos)
      targetLook.current.set(...m.look)
    } else {
      targetPos.current.set(...cfg.camPos)
      targetLook.current.set(...cfg.lookAt)
    }

    targetBg.current.set(cfg.bg)
    targetFog.current.set(cfg.fog)

    const k = reduced ? 1 : 1 - Math.pow(0.012, clampedDt)

    if (!reduced && !(activeSceneId === 'about' && pcFocused)) {
      if (mobile) {
        const breath = Math.sin(state.clock.elapsedTime * 0.45) * 0.25
        const ox = touchOffset.current.x + gyroOffset.current.x * 1.45 + breath
        const oy = touchOffset.current.y + gyroOffset.current.y * 0.8
        targetPos.current.x += ox
        targetPos.current.y += oy
        targetLook.current.x += ox * 0.35
      } else {
        const sway = activeSceneId === 'about' ? 0.24 : 0.6
        targetPos.current.x += state.pointer.x * sway
        targetPos.current.y += state.pointer.y * (sway * 0.4)
      }
    }

    camera.position.lerp(targetPos.current, k)
    lookCurrent.current.lerp(targetLook.current, k)
    camera.lookAt(lookCurrent.current)

    if (threeScene.background instanceof THREE.Color) {
      threeScene.background.lerp(targetBg.current, k * 1.4)
    }
    if (threeScene.fog instanceof THREE.Fog) {
      threeScene.fog.color.lerp(targetFog.current, k * 1.4)
      threeScene.fog.near = THREE.MathUtils.lerp(threeScene.fog.near, cfg.fogNear, k)
      threeScene.fog.far = THREE.MathUtils.lerp(threeScene.fog.far, cfg.fogFar, k)
    }
  })

  return null
}

export function WorldCanvas({
  lowPower,
  mobile = false,
  gyroEnabled = false,
  activeSkillId,
  onSelectSkill,
  activeMemoryId,
  onSelectMemory,
}) {
  const { scene } = useArchive()
  const reduced = usePrefersReducedMotion()
  const useShadows = !lowPower && !mobile

  return (
    <div className="world-canvas-wrap">
      <Canvas
        shadows={useShadows}
        camera={{ position: mobile ? [0.6, 3.1, 21.5] : [0.4, 3.0, 18.8], fov: mobile ? 56 : 46, near: 0.1, far: 130 }}
        dpr={mobile || lowPower ? [1, 1] : [1, 1.35]}
        gl={{
          antialias: !lowPower && !mobile,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
      >
        <color attach="background" args={['#F2EFE7']} />
        <fog attach="fog" args={['#F2EFE7', 26, 74]} />

        <hemisphereLight args={['#ffffff', '#ded7c8', 1.25]} />
        <directionalLight
          position={[18, 28, 22]}
          intensity={1.35}
          color="#fffaf0"
          castShadow={useShadows}
          shadow-mapSize={[512, 512]}
          shadow-camera-left={-48}
          shadow-camera-right={48}
          shadow-camera-top={48}
          shadow-camera-bottom={-68}
        />
        <directionalLight position={[-16, 12, -18]} intensity={0.42} color="#dce4ff" />

        <ArchiveHallRoom isActive={scene === 'hall'} />
        <PersonalArchiveRoom />
        <ProjectArtifactsRoom isActive={scene === 'projects'} />
        <SystemCoreRoom activeSkillId={activeSkillId} onSelectSkill={onSelectSkill} />
        <MemoryVaultRoom activeMemoryId={activeMemoryId} onSelectMemory={onSelectMemory} />
        <ExitProtocolRoom />

        <CameraAndAtmosphere reduced={reduced} mobile={mobile} gyroEnabled={gyroEnabled} />
      </Canvas>
    </div>
  )
}
