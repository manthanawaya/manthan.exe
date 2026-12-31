import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import { useArchive } from '../../context/ArchiveContext'
import { useSound } from '../../hooks/useSound'
import { createAnimatedScreenTexture } from './screenTextures'
import {
  getGalleryPosterTexture,
  getKeyboardTexture,
  getPlasterTexture,
  getTerrazzoTexture,
  getVentTexture,
  getWallMuralTexture,
} from './surfaceTextures'

function FramedPoster({ position, rotation = [0, 0, 0], variant = 0 }) {
  const poster = useMemo(() => getGalleryPosterTexture(variant), [variant])
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[2.1, 2.9, 0.12]} />
        <meshStandardMaterial color="#202126" roughness={0.48} />
      </mesh>
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[1.88, 2.66]} />
        <meshBasicMaterial map={poster} />
      </mesh>
    </group>
  )
}

function DetailedCRT({ position, rotation = [0, 0, 0], accent = '#3155E7', scale = 1, withKeyboard = false, isActive = true }) {
  const screen = useMemo(() => createAnimatedScreenTexture('crt', accent), [accent])
  const vent = useMemo(() => getVentTexture(), [])
  const kbTex = useMemo(() => getKeyboardTexture(), [])
  const timer = useRef(0)

  useEffect(() => () => screen.dispose(), [screen])

  useFrame((_, dt) => {
    if (!isActive) return
    timer.current += dt
    if (timer.current > 0.16) {
      screen.draw(timer.current)
      timer.current = 0
    }
  })

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main sculpted CRT housing */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.7, 1.36, 1.28]} />
        <meshStandardMaterial color="#e6dfd0" roughness={0.62} />
      </mesh>
      {/* Rear tapering tube shell */}
      <mesh position={[0, 0.02, -0.78]} castShadow>
        <boxGeometry args={[1.2, 0.96, 0.42]} />
        <meshStandardMaterial color="#dcd5c6" map={vent} roughness={0.68} />
      </mesh>
      {/* Front recessed bezel */}
      <mesh position={[0, 0.05, 0.65]}>
        <boxGeometry args={[1.5, 1.14, 0.06]} />
        <meshStandardMaterial color="#202126" roughness={0.45} />
      </mesh>
      {/* Animated screen */}
      <mesh position={[0, 0.05, 0.69]}>
        <planeGeometry args={[1.32, 0.96]} />
        <meshBasicMaterial map={screen.texture} />
      </mesh>
      {/* Power rocker & rotary dials */}
      <mesh position={[0.62, -0.52, 0.66]}>
        <boxGeometry args={[0.14, 0.08, 0.04]} />
        <meshStandardMaterial color="#F05A3C" roughness={0.45} />
      </mesh>
      <mesh position={[-0.55, -0.52, 0.66]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.05, 16]} />
        <meshStandardMaterial color="#202126" />
      </mesh>
      <mesh position={[-0.38, -0.52, 0.66]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.05, 16]} />
        <meshStandardMaterial color="#202126" />
      </mesh>
      {/* Swivel pedestal base */}
      <mesh position={[0, -0.78, -0.05]} castShadow>
        <cylinderGeometry args={[0.56, 0.64, 0.2, 24]} />
        <meshStandardMaterial color="#202126" roughness={0.5} />
      </mesh>
      {withKeyboard ? (
        <group position={[0, -0.82, 0.95]} rotation={[0.1, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.55, 0.1, 0.56]} />
            <meshStandardMaterial color="#e0d8c8" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.45, 0.46]} />
            <meshBasicMaterial map={kbTex} />
          </mesh>
        </group>
      ) : null}
    </group>
  )
}

function ArchivalCabinet({ position, rotation = [0, 0, 0] }) {
  const spines = ['#3155E7', '#F05A3C', '#D4E548', '#E78AB6', '#202126', '#f2efe7']
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 4.2, 0.9]} />
        <meshStandardMaterial color="#202126" roughness={0.55} />
      </mesh>
      {[0.7, 1.6, 2.5, 3.4].map((y, row) => (
        <group key={y} position={[0, y, 0.42]}>
          {[0, 1, 2, 3, 4, 5].map((col) => (
            <mesh key={col} position={[-0.78 + col * 0.31, 0.18, 0.03]}>
              <boxGeometry args={[0.24, 0.58, 0.16]} />
              <meshStandardMaterial color={spines[(row + col) % spines.length]} roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function PaintedDoorway({ position, rotation = [0, 0, 0], targetScene, label, color }) {
  const { goTo, setHoveredObject, soundOn } = useArchive()
  const play = useSound(soundOn)

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation()
        play('click')
        goTo(targetScene)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHoveredObject(label)
      }}
      onPointerOut={() => setHoveredObject(null)}
    >
      {/* Thick gallery jamb surround */}
      <mesh position={[0, 2.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.7, 5.7, 0.65]} />
        <meshStandardMaterial color={color} roughness={0.48} />
      </mesh>
      {/* Stepped inner threshold molding */}
      <mesh position={[0, 2.55, 0.34]}>
        <planeGeometry args={[2.55, 4.9]} />
        <meshStandardMaterial color="#202126" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.08, 0.38]}>
        <boxGeometry args={[3.0, 0.14, 0.28]} />
        <meshStandardMaterial color="#D4E548" roughness={0.5} />
      </mesh>
      <Html position={[0, 6.2, 0.35]} center distanceFactor={16}>
        <div className="exh-3d-label" style={{ '--lbl-color': color }}>
          {label}
        </div>
      </Html>
    </group>
  )
}

function CenterInstallation({ isActive = true }) {
  const { setHoveredObject, soundOn } = useArchive()
  const play = useSound(soundOn)
  const ringA = useRef()
  const cubeRef = useRef()
  const sphereRef = useRef()
  const spinBoostRef = useRef(0)

  useFrame((_, dt) => {
    if (!isActive) return
    const speed = 1 + spinBoostRef.current
    if (ringA.current) ringA.current.rotation.y += dt * 0.22 * speed
    if (cubeRef.current) {
      cubeRef.current.rotation.x += dt * 0.16 * speed
      cubeRef.current.rotation.y += dt * 0.24 * speed
    }
    if (spinBoostRef.current > 0.01) {
      spinBoostRef.current = Math.max(0, spinBoostRef.current - dt * 2.4)
    }
  })

  return (
    <group
      position={[1.4, 0, -4.5]}
      onClick={(e) => {
        e.stopPropagation()
        play('powerup')
        spinBoostRef.current = 6
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHoveredObject('Kinetic Sculpture (Click to spin)')
      }}
      onPointerOut={() => setHoveredObject(null)}
    >
      {/* Two-tier museum plinth */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.9, 3.1, 0.7, 48]} />
        <meshStandardMaterial color="#e0dbd0" roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.15, 2.3, 0.45, 48]} />
        <meshStandardMaterial color="#202126" roughness={0.5} />
      </mesh>
      <Float speed={1.1} floatIntensity={0.4}>
        <mesh ref={sphereRef} position={[0, 3.65, 0]} castShadow>
          <sphereGeometry args={[1.55, 48, 48]} />
          <meshStandardMaterial color="#F05A3C" roughness={0.36} />
        </mesh>
      </Float>
      <mesh ref={ringA} position={[0, 3.65, 0]} rotation={[0.45, 0, 0.28]}>
        <torusGeometry args={[2.68, 0.11, 20, 64]} />
        <meshStandardMaterial color="#3155E7" roughness={0.35} />
      </mesh>
      <Float speed={1.6} floatIntensity={0.55}>
        <mesh ref={cubeRef} position={[2.85, 5.25, -0.6]} castShadow>
          <boxGeometry args={[0.78, 0.78, 0.78]} />
          <meshStandardMaterial color="#D4E548" roughness={0.4} />
        </mesh>
      </Float>
      <Float speed={1.3} floatIntensity={0.45}>
        <mesh position={[-2.95, 4.9, 0.3]} rotation={[0.22, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.96, 0.96, 0.18, 40]} />
          <meshStandardMaterial color="#E78AB6" roughness={0.42} />
        </mesh>
      </Float>
    </group>
  )
}

export function ArchiveHallRoom({ isActive = true }) {
  const floorTex = useMemo(() => getTerrazzoTexture('#e9e4d9', 'rgba(32,33,38,0.09)', 7), [])
  const plasterTex = useMemo(() => getPlasterTexture('#f2efe7'), [])
  const hallMural = useMemo(
    () => getWallMuralTexture('ARCHIVE', 'DIGITAL MUSEUM // 02', ['#3155E7', '#D4E548', '#F05A3C']),
    [],
  )
  const arches = [-16, -7, 2, 11]

  return (
    <group position={[0, 0, 0]}>
      {/* Detailed Terrazzo Gallery Floor + bold graphic geometric floor inlays */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow>
        <planeGeometry args={[36, 54]} />
        <meshStandardMaterial map={floorTex} roughness={0.72} metalness={0.04} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.4, 0.012, -4.5]}>
        <circleGeometry args={[5.4, 48]} />
        <meshStandardMaterial color="#3155E7" transparent opacity={0.14} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.4, 0.014, 9.5]}>
        <planeGeometry args={[0.22, 22]} />
        <meshStandardMaterial color="#F05A3C" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.2, 0.014, 4.5]}>
        <circleGeometry args={[2.4, 40]} />
        <meshStandardMaterial color="#D4E548" transparent opacity={0.55} />
      </mesh>

      {/* Plaster Side Walls with Ink Baseboards & Bold Wall Mural */}
      <mesh position={[-12.6, 5.5, -2]} receiveShadow>
        <boxGeometry args={[0.9, 11, 48]} />
        <meshStandardMaterial map={plasterTex} roughness={0.82} />
      </mesh>
      <mesh position={[12.6, 5.5, -2]} receiveShadow>
        <boxGeometry args={[0.9, 11, 48]} />
        <meshStandardMaterial map={plasterTex} roughness={0.82} />
      </mesh>
      <mesh position={[12.02, 5.2, 1.0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[12.5, 4.6]} />
        <meshBasicMaterial map={hallMural} />
      </mesh>
      <mesh position={[-12.05, 0.25, -2]}>
        <boxGeometry args={[0.18, 0.5, 48]} />
        <meshStandardMaterial color="#202126" roughness={0.6} />
      </mesh>
      <mesh position={[12.05, 0.25, -2]}>
        <boxGeometry args={[0.18, 0.5, 48]} />
        <meshStandardMaterial color="#202126" roughness={0.6} />
      </mesh>

      {/* Overhead gallery track lighting rail & hanging graphic banners */}
      <mesh position={[1.4, 9.2, -2]}>
        <boxGeometry args={[0.2, 0.2, 38]} />
        <meshStandardMaterial color="#202126" />
      </mesh>
      {[-11, -1, 7].map((bz, idx) => (
        <group key={bz} position={[idx % 2 === 0 ? 5.8 : -4.4, 7.6, bz]}>
          <mesh>
            <boxGeometry args={[0.04, 3.2, 0.04]} />
            <meshStandardMaterial color="#202126" />
          </mesh>
          <mesh position={[0, -1.2, 0]}>
            <boxGeometry args={[2.1, 1.35, 0.08]} />
            <meshStandardMaterial
              color={['#D4E548', '#E78AB6', '#F05A3C'][idx]}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}

      {/* Framed exhibition posters along the gallery walls */}
      <FramedPoster position={[12.02, 4.4, 8.2]} rotation={[0, -Math.PI / 2, 0]} variant={0} />
      <FramedPoster position={[12.02, 4.4, -7.8]} rotation={[0, -Math.PI / 2, 0]} variant={1} />
      <FramedPoster position={[-12.02, 4.4, 8.2]} rotation={[0, Math.PI / 2, 0]} variant={2} />

      {/* Architectural ribs & coffered ceiling cross-beams */}
      {arches.map((z, i) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-11.6, 5.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.05, 10.4, 0.9]} />
            <meshStandardMaterial color={i === 1 ? '#3155E7' : '#ded9cd'} roughness={0.58} />
          </mesh>
          <mesh position={[11.6, 5.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.05, 10.4, 0.9]} />
            <meshStandardMaterial color={i === 1 ? '#3155E7' : '#ded9cd'} roughness={0.58} />
          </mesh>
          <mesh position={[0, 10.0, 0]} castShadow>
            <boxGeometry args={[24.2, 0.9, 0.95]} />
            <meshStandardMaterial color={i === 1 ? '#3155E7' : '#ded9cd'} roughness={0.58} />
          </mesh>
        </group>
      ))}

      {/* Sculptural CRT totem desk & exhibition bench */}
      <group position={[8.6, 0, 5.0]} rotation={[0, -0.58, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 1.1, 1.7]} />
          <meshStandardMaterial color="#e0dad0" roughness={0.65} />
        </mesh>
        <DetailedCRT position={[-0.3, 1.98, -0.1]} accent="#3155E7" scale={0.95} withKeyboard isActive={isActive} />
        <DetailedCRT position={[0.92, 1.85, -0.25]} rotation={[0, -0.35, 0]} accent="#F05A3C" scale={0.78} isActive={isActive} />
      </group>

      {/* Gallery visitor bench */}
      <group position={[5.6, 0, 10.5]}>
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.16, 1.0]} />
          <meshStandardMaterial color="#202126" roughness={0.48} />
        </mesh>
        {[-1.2, 1.2].map((lx) => (
          <mesh key={lx} position={[lx, 0.22, 0]} castShadow>
            <boxGeometry args={[0.18, 0.44, 0.85]} />
            <meshStandardMaterial color="#3155E7" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Detailed steel archival cabinets with colored dossiers */}
      <ArchivalCabinet position={[10.4, 0, -11.5]} rotation={[0, -Math.PI / 2, 0]} />
      <ArchivalCabinet position={[-10.4, 0, -11.5]} rotation={[0, Math.PI / 2, 0]} />

      {/* Central surreal pop-art sculpture */}
      <CenterInstallation isActive={isActive} />

      {/* Five distinct painted architectural doorways */}
      <PaintedDoorway
        position={[-11.8, 0, -2.5]}
        rotation={[0, Math.PI / 2, 0]}
        targetScene="about"
        label="03 · Personal Archive"
        color="#F05A3C"
      />
      <PaintedDoorway
        position={[11.8, 0, -2.5]}
        rotation={[0, -Math.PI / 2, 0]}
        targetScene="projects"
        label="04 · Corrupted Lab"
        color="#3155E7"
      />
      <PaintedDoorway
        position={[0, 0, -21.5]}
        targetScene="skills"
        label="05 · System Core"
        color="#202126"
      />
      <PaintedDoorway
        position={[-6.8, 0, -19.2]}
        rotation={[0, 0.35, 0]}
        targetScene="journey"
        label="06 · Memory Vault"
        color="#E78AB6"
      />
      <PaintedDoorway
        position={[6.8, 0, -19.2]}
        rotation={[0, -0.35, 0]}
        targetScene="contact"
        label="07 · Exit Protocol"
        color="#D4E548"
      />
    </group>
  )
}
