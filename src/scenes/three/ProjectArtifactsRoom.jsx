import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Html } from '@react-three/drei'
import { useArchive } from '../../context/ArchiveContext'
import { useSound } from '../../hooks/useSound'
import { createAnimatedScreenTexture } from './screenTextures'

function InstallationPlinth({ position, projectId, label, accent, plinthColor = '#e3dfd5', children }) {
  const { setActiveProject, activeProject, setHoveredObject, soundOn } = useArchive()
  const play = useSound(soundOn)
  const selected = activeProject === projectId

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        play('click')
        setActiveProject(projectId)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHoveredObject(label)
      }}
      onPointerOut={() => setHoveredObject(null)}
    >
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.5, 2.5]} />
        <meshStandardMaterial color={selected ? accent : plinthColor} roughness={0.65} />
      </mesh>
      <group position={[0, 0.5, 0]}>{children}</group>
      <Html position={[0, 3.8, 0]} center distanceFactor={14}>
        <div className="exh-3d-label" style={{ '--lbl-color': accent }}>
          {label}
        </div>
      </Html>
    </group>
  )
}

function PetiPackSculpture({ isActive }) {
  const screen = useMemo(() => createAnimatedScreenTexture('petipack', '#3155E7'), [])
  const scanRef = useRef()
  const timer = useRef(0)
  useEffect(() => () => screen.dispose(), [screen])

  useFrame(({ clock }, dt) => {
    if (!isActive) return
    timer.current += dt
    if (timer.current > 0.16) {
      screen.draw(timer.current)
      timer.current = 0
    }
    if (scanRef.current) {
      scanRef.current.position.y = 1.2 + Math.sin(clock.elapsedTime * 2.0) * 0.72
    }
  })

  return (
    <group>
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, 1.3, -0.45]} castShadow>
          <boxGeometry args={[0.1, 2.6, 0.65]} />
          <meshStandardMaterial color="#202126" roughness={0.45} />
        </mesh>
      ))}
      {[0.6, 1.4, 2.2].map((y, row) => (
        <group key={y}>
          <mesh position={[0, y, -0.45]}>
            <boxGeometry args={[1.82, 0.08, 0.7]} />
            <meshStandardMaterial color="#202126" roughness={0.5} />
          </mesh>
          {[-0.42, 0.4].map((bx, i) => (
            <mesh key={bx} position={[bx, y + 0.27, -0.45]} castShadow>
              <boxGeometry args={[0.54, 0.44, 0.46]} />
              <meshStandardMaterial
                color={row === 1 && i === 0 ? '#F05A3C' : i === 0 ? '#3155E7' : '#D4E548'}
                roughness={0.52}
              />
            </mesh>
          ))}
        </group>
      ))}
      <mesh ref={scanRef} position={[0, 1.2, -0.06]}>
        <boxGeometry args={[1.82, 0.04, 0.04]} />
        <meshStandardMaterial color="#F05A3C" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.95, 0.5]} castShadow>
        <boxGeometry args={[1.15, 0.82, 0.12]} />
        <meshStandardMaterial color="#202126" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.95, 0.57]}>
        <planeGeometry args={[1.0, 0.68]} />
        <meshBasicMaterial map={screen.texture} />
      </mesh>
    </group>
  )
}

function VisionGestureSculpture() {
  const ring = useRef()
  const hand = useRef()
  const points = [
    [0, 0, 0],
    [-0.42, 0.46, 0.1],
    [-0.22, 0.9, 0.03],
    [0.0, 1.04, 0],
    [0.24, 0.92, -0.04],
    [0.44, 0.62, 0.08],
  ]

  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.z += dt * 0.45
    if (hand.current) hand.current.rotation.y += dt * 0.35
  })

  return (
    <group>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.52, 1.1, 20]} />
        <meshStandardMaterial color="#202126" roughness={0.45} />
      </mesh>
      <group ref={hand} position={[0, 1.65, 0]}>
        <mesh ref={ring}>
          <torusGeometry args={[1.02, 0.05, 14, 48]} />
          <meshStandardMaterial color="#3155E7" roughness={0.38} />
        </mesh>
        <group position={[0, -0.35, 0]}>
          {points.map((p, i) => (
            <mesh key={i} position={p} castShadow>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color={i === 0 ? '#F05A3C' : '#E78AB6'} roughness={0.38} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

function FluxArcadeSculpture({ isActive }) {
  const screen = useMemo(() => createAnimatedScreenTexture('flux', '#F05A3C'), [])
  const timer = useRef(0)
  useEffect(() => () => screen.dispose(), [screen])

  useFrame((_, dt) => {
    if (!isActive) return
    timer.current += dt
    if (timer.current > 0.12) {
      screen.draw(timer.current)
      timer.current = 0
    }
  })

  return (
    <group>
      <mesh position={[0, 1.35, -0.1]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 2.7, 1.05]} />
        <meshStandardMaterial color="#F05A3C" roughness={0.45} />
      </mesh>
      <mesh position={[0, 2.5, 0.45]}>
        <boxGeometry args={[1.38, 0.34, 0.14]} />
        <meshStandardMaterial color="#D4E548" roughness={0.42} />
      </mesh>
      <mesh position={[0, 1.72, 0.44]} rotation={[-0.08, 0, 0]}>
        <planeGeometry args={[1.18, 0.92]} />
        <meshBasicMaterial map={screen.texture} />
      </mesh>
      <mesh position={[0, 1.02, 0.6]} rotation={[0.22, 0, 0]}>
        <boxGeometry args={[1.38, 0.18, 0.56]} />
        <meshStandardMaterial color="#202126" roughness={0.45} />
      </mesh>
      <mesh position={[-0.36, 1.24, 0.65]}>
        <sphereGeometry args={[0.1, 14, 14]} />
        <meshStandardMaterial color="#F2EFE7" roughness={0.3} />
      </mesh>
      {[0.14, 0.36].map((bx, i) => (
        <mesh key={bx} position={[bx, 1.12, 0.66]}>
          <cylinderGeometry args={[0.07, 0.07, 0.06, 16]} />
          <meshStandardMaterial color={i === 0 ? '#D4E548' : '#E78AB6'} roughness={0.38} />
        </mesh>
      ))}
    </group>
  )
}

function TeacherCopilotSculpture() {
  const core = useRef()
  const ring = useRef()
  useFrame((_, dt) => {
    if (core.current) core.current.rotation.y += dt * 0.42
    if (ring.current) ring.current.rotation.z -= dt * 0.5
  })

  return (
    <group>
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.6, 1.44, 24]} />
        <meshStandardMaterial color="#3155E7" roughness={0.4} />
      </mesh>
      <Float speed={1.5} floatIntensity={0.3}>
        <group position={[0, 2.15, 0]}>
          <mesh ref={core} castShadow>
            <octahedronGeometry args={[0.64, 0]} />
            <meshStandardMaterial color="#D4E548" roughness={0.35} />
          </mesh>
          <mesh ref={ring} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.0, 0.045, 14, 48]} />
            <meshStandardMaterial color="#202126" roughness={0.45} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

function StreamPulseSculpture() {
  const reels = useRef([])
  useFrame((_, dt) => {
    reels.current.forEach((r, i) => {
      if (r) r.rotation.z += dt * (i % 2 === 0 ? 0.9 : -0.9)
    })
  })

  return (
    <group>
      <mesh position={[0, 1.32, -0.15]} castShadow>
        <boxGeometry args={[1.65, 2.6, 0.78]} />
        <meshStandardMaterial color="#202126" roughness={0.5} />
      </mesh>
      {[-0.4, 0.4].map((rx, i) => (
        <mesh
          key={rx}
          ref={(el) => { reels.current[i] = el }}
          position={[rx, 2.02, 0.27]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.34, 0.34, 0.08, 24]} />
          <meshStandardMaterial color="#F2EFE7" roughness={0.4} />
        </mesh>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[-0.48 + i * 0.32, 0.96, 0.27]}>
          <boxGeometry args={[0.24, 0.76, 0.14]} />
          <meshStandardMaterial
            color={['#3155E7', '#F05A3C', '#D4E548', '#E78AB6'][i]}
            roughness={0.45}
          />
        </mesh>
      ))}
    </group>
  )
}

function AsciiVerseSculpture({ isActive }) {
  const screen = useMemo(() => createAnimatedScreenTexture('ascii', '#202126'), [])
  const timer = useRef(0)
  useEffect(() => () => screen.dispose(), [screen])

  useFrame((_, dt) => {
    if (!isActive) return
    timer.current += dt
    if (timer.current > 0.18) {
      screen.draw(timer.current)
      timer.current = 0
    }
  })

  return (
    <group>
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.18, 1.25]} />
        <meshStandardMaterial color="#202126" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.42, -0.05]} castShadow>
        <boxGeometry args={[1.82, 1.42, 1.22]} />
        <meshStandardMaterial color="#e6e1d5" roughness={0.58} />
      </mesh>
      <mesh position={[0, 1.44, 0.57]}>
        <planeGeometry args={[1.52, 1.1]} />
        <meshBasicMaterial map={screen.texture} />
      </mesh>
    </group>
  )
}

import { getGalleryPosterTexture, getPlasterTexture, getTerrazzoTexture, getWallMuralTexture } from './surfaceTextures'

export function ProjectArtifactsRoom({ isActive = true }) {
  const floorTex = useMemo(() => getTerrazzoTexture('#ebe7dd', 'rgba(32,33,38,0.09)', 6), [])
  const plasterTex = useMemo(() => getPlasterTexture('#f2efe7'), [])
  const labMural = useMemo(
    () => getWallMuralTexture('LAB 04', 'CORRUPTED EXPERIMENTS', ['#202126', '#D4E548', '#E78AB6']),
    [],
  )
  const poster0 = useMemo(() => getGalleryPosterTexture(0), [])
  const poster2 = useMemo(() => getGalleryPosterTexture(2), [])

  return (
    <group position={[34, 0, -2]}>
      {/* Warm Terrazzo Gallery Lab floor + colorful geometric installation zone pads */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 34]} />
        <meshStandardMaterial map={floorTex} roughness={0.76} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.5, 0.015, 0.5]}>
        <circleGeometry args={[4.4, 48]} />
        <meshStandardMaterial color="#3155E7" transparent opacity={0.14} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.5, 0.015, 0.5]}>
        <circleGeometry args={[4.4, 48]} />
        <meshStandardMaterial color="#F05A3C" transparent opacity={0.14} />
      </mesh>

      {/* Architectural back wall with bold Bauhaus LAB mural */}
      <mesh position={[0, 5.4, -10.8]} receiveShadow>
        <boxGeometry args={[32, 10.8, 0.8]} />
        <meshStandardMaterial map={plasterTex} roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.25, -10.32]}>
        <boxGeometry args={[32, 0.5, 0.18]} />
        <meshStandardMaterial color="#202126" roughness={0.6} />
      </mesh>
      <mesh position={[0, 6.2, -10.32]}>
        <planeGeometry args={[15.8, 5.8]} />
        <meshBasicMaterial map={labMural} />
      </mesh>

      {/* Hanging exhibition pennant strips */}
      {[-6.2, 0, 6.2].map((px, i) => (
        <mesh key={px} position={[px, 8.8, -2.5]}>
          <boxGeometry args={[2.2, 0.9, 0.08]} />
          <meshStandardMaterial color={['#F05A3C', '#3155E7', '#D4E548'][i]} roughness={0.48} />
        </mesh>
      ))}

      {/* Framed laboratory posters */}
      <group position={[-10.2, 4.8, -10.3]}>
        <mesh castShadow>
          <boxGeometry args={[2.1, 2.9, 0.1]} />
          <meshStandardMaterial color="#202126" />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[1.88, 2.66]} />
          <meshBasicMaterial map={poster0} />
        </mesh>
      </group>
      <group position={[10.2, 4.8, -10.3]}>
        <mesh castShadow>
          <boxGeometry args={[2.1, 2.9, 0.1]} />
          <meshStandardMaterial color="#202126" />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[1.88, 2.66]} />
          <meshBasicMaterial map={poster2} />
        </mesh>
      </group>

      {/* 6 Physical Sculptural Project Installations */}
      <InstallationPlinth position={[-7.6, 0, 2.2]} projectId="petipack" label="01 · PetiPack" accent="#F05A3C">
        <PetiPackSculpture isActive={isActive} />
      </InstallationPlinth>

      <InstallationPlinth position={[-3.2, 0, -3.2]} projectId="visiongesture" label="02 · VisionGesture AI" accent="#3155E7">
        <VisionGestureSculpture />
      </InstallationPlinth>

      <InstallationPlinth position={[1.0, 0, 1.8]} projectId="flux" label="03 · FLUX" accent="#F05A3C">
        <FluxArcadeSculpture isActive={isActive} />
      </InstallationPlinth>

      <InstallationPlinth position={[5.0, 0, -3.2]} projectId="teacher-copilot" label="04 · Teacher Copilot" accent="#D4E548">
        <TeacherCopilotSculpture />
      </InstallationPlinth>

      <InstallationPlinth position={[8.6, 0, 2.2]} projectId="streampulse" label="05 · StreamPulse" accent="#E78AB6">
        <StreamPulseSculpture />
      </InstallationPlinth>

      <InstallationPlinth position={[-6.8, 0, -6.2]} projectId="asciiverse" label="06 · ASCIIVerse" accent="#202126">
        <AsciiVerseSculpture isActive={isActive} />
      </InstallationPlinth>
    </group>
  )
}
