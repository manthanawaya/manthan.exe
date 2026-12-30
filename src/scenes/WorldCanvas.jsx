import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneMap } from '../data/scenes'
import { useArchive } from '../context/ArchiveContext'
import { usePrefersReducedMotion } from '../hooks/useMedia'
import { ArchiveHallRoom } from './three/ArchiveHallRoom'
import { PersonalArchiveRoom } from './three/PersonalArchiveRoom'
import { ProjectArtifactsRoom } from './three/ProjectArtifactsRoom'
import { ExitProtocolRoom, MemoryVaultRoom, SystemCoreRoom } from './three/OtherRooms'

function CameraAndAtmosphere({ reduced }) {
  const { scene: activeSceneId, pcFocused } = useArchive()
  const { camera, scene: threeScene } = useThree()
  const lookCurrent = useRef(new THREE.Vector3(-1.4, 2.5, -8.5))
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())
  const targetBg = useRef(new THREE.Color('#F2EFE7'))
  const targetFog = useRef(new THREE.Color('#F2EFE7'))

  useFrame((state, dt) => {
    const cfg = sceneMap[activeSceneId] || sceneMap.hall
    if (activeSceneId === 'about' && pcFocused) {
      // Smooth zoomed close-up straight onto the MAN.OS CRT screen
      targetPos.current.set(-32.25, 2.6, 3.05)
      targetLook.current.set(-31.65, 2.58, -2.05)
    } else {
      targetPos.current.set(...cfg.camPos)
      targetLook.current.set(...cfg.lookAt)
    }
    targetBg.current.set(cfg.bg)
    targetFog.current.set(cfg.fog)

    const k = reduced ? 1 : 1 - Math.pow(0.015, dt)
    if (!reduced && !(activeSceneId === 'about' && pcFocused)) {
      const sway = activeSceneId === 'about' ? 0.28 : 0.68
      targetPos.current.x += state.pointer.x * sway
      targetPos.current.y += state.pointer.y * (sway * 0.45)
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

export function WorldCanvas({ lowPower, activeSkillId, onSelectSkill, activeMemoryId, onSelectMemory }) {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="world-canvas-wrap">
      <Canvas
        shadows={!lowPower}
        camera={{ position: [-3.6, 3.0, 19.5], fov: 46, near: 0.1, far: 140 }}
        dpr={lowPower ? [1, 1] : [1, 1.5]}
        gl={{ antialias: !lowPower, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#F2EFE7']} />
        <fog attach="fog" args={['#F2EFE7', 24, 72]} />

        <hemisphereLight args={['#ffffff', '#ded7c8', 1.2]} />
        <directionalLight
          position={[18, 28, 22]}
          intensity={1.4}
          color="#fffaf0"
          castShadow={!lowPower}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-58}
          shadow-camera-right={58}
          shadow-camera-top={58}
          shadow-camera-bottom={-76}
        />
        <directionalLight position={[-16, 12, -18]} intensity={0.44} color="#dce4ff" />

        <ArchiveHallRoom />
        <PersonalArchiveRoom />
        <ProjectArtifactsRoom />
        <SystemCoreRoom activeSkillId={activeSkillId} onSelectSkill={onSelectSkill} />
        <MemoryVaultRoom activeMemoryId={activeMemoryId} onSelectMemory={onSelectMemory} />
        <ExitProtocolRoom />

        <CameraAndAtmosphere reduced={reduced} />
      </Canvas>
    </div>
  )
}
