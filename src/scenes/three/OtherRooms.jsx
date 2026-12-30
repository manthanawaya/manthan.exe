import { useMemo } from 'react'
import { Float, Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { allSkills } from '../../data/skills'
import { memories } from '../../data/journey'
import {
  getGalleryPosterTexture,
  getPlaqueTexture,
  getPlasterTexture,
  getTerrazzoTexture,
  getWallMuralTexture,
} from './surfaceTextures'
import { fireConfetti } from '../../utils/confetti'

/* SCENE 05 — SYSTEM CORE: Kinetic sculptural mobile inside a crisp curved gallery atrium */
export function SystemCoreRoom({ activeSkillId, onSelectSkill }) {
  const ringA = useRef()
  const ringB = useRef()
  const orbitRef = useRef()
  const floorTex = useMemo(() => getTerrazzoTexture('#e7ebf0', 'rgba(32,33,38,0.08)', 6), [])
  const coreMural = useMemo(
    () => getWallMuralTexture('CORE 05', 'CONNECTED TECHNOLOGIES', ['#3155E7', '#E78AB6', '#D4E548']),
    [],
  )

  const nodes = useMemo(
    () =>
      allSkills.slice(0, 16).map((skill, i, arr) => {
        const angle = (i / arr.length) * Math.PI * 2
        const r = 6.2 + (i % 2) * 1.15
        return {
          skill,
          pos: [Math.cos(angle) * r, 3.8 + Math.sin(i * 1.6) * 1.45, Math.sin(angle) * r],
          color: ['#3155E7', '#F05A3C', '#D4E548', '#E78AB6'][i % 4],
        }
      }),
    [],
  )

  const wireGeo = useMemo(() => {
    const pts = []
    nodes.forEach((n) => pts.push(0, 3.8, 0, n.pos[0], n.pos[1], n.pos[2]))
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [nodes])

  useFrame((_, dt) => {
    if (ringA.current) ringA.current.rotation.y += dt * 0.22
    if (ringB.current) ringB.current.rotation.x += dt * 0.16
    if (orbitRef.current) orbitRef.current.rotation.y += dt * 0.08
  })

  return (
    <group position={[1.4, 0, -52]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 36]} />
        <meshStandardMaterial map={floorTex} roughness={0.76} />
      </mesh>
      {/* Concentric floor inlay rings */}
      {[3.8, 6.4, 8.8].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <ringGeometry args={[r - 0.06, r, 64]} />
          <meshStandardMaterial color="#202126" roughness={0.7} />
        </mesh>
      ))}
      {/* Base plinth disc */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.1, 2.35, 0.56, 48]} />
        <meshStandardMaterial color="#202126" roughness={0.5} />
      </mesh>

      {/* Architectural back wall mural + vertical fin columns framing the atrium */}
      <mesh position={[0, 5.4, -10.4]}>
        <boxGeometry args={[28, 10.8, 0.7]} />
        <meshStandardMaterial color="#f2efe7" roughness={0.82} />
      </mesh>
      <mesh position={[0, 6.2, -9.95]}>
        <planeGeometry args={[15.5, 5.6]} />
        <meshBasicMaterial map={coreMural} />
      </mesh>
      {[-9.5, -5.5, 5.5, 9.5].map((x) => (
        <mesh key={x} position={[x, 5.0, -9.5]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 10, 1.4]} />
          <meshStandardMaterial color={Math.abs(x) < 6 ? '#3155E7' : '#d6dae2'} roughness={0.55} />
        </mesh>
      ))}

      {/* Core Ultramarine sculptural icosahedron */}
      <mesh position={[0, 3.8, 0]} castShadow>
        <icosahedronGeometry args={[1.42, 1]} />
        <meshStandardMaterial color="#3155E7" roughness={0.35} />
      </mesh>
      <mesh ref={ringA} position={[0, 3.8, 0]}>
        <torusGeometry args={[3.4, 0.085, 16, 64]} />
        <meshStandardMaterial color="#202126" roughness={0.45} />
      </mesh>
      <mesh ref={ringB} position={[0, 3.8, 0]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[4.5, 0.065, 16, 64]} />
        <meshStandardMaterial color="#F05A3C" roughness={0.45} />
      </mesh>

      <group ref={orbitRef}>
        <lineSegments geometry={wireGeo}>
          <lineBasicMaterial color="#202126" transparent opacity={0.32} />
        </lineSegments>
        {nodes.map(({ skill, pos, color }) => {
          const active = activeSkillId === skill.id
          return (
            <group
              key={skill.id}
              position={pos}
              onClick={(e) => {
                e.stopPropagation()
                onSelectSkill?.(skill.id)
              }}
            >
              <mesh scale={active ? 1.55 : 1} castShadow>
                <sphereGeometry args={[0.4, 24, 24]} />
                <meshStandardMaterial color={color} roughness={0.36} />
              </mesh>
              {active ? (
                <Html position={[0, 0.95, 0]} center distanceFactor={14}>
                  <div className="exh-3d-label" style={{ '--lbl-color': color }}>
                    {skill.name}
                  </div>
                </Html>
              ) : null}
            </group>
          )
        })}
      </group>
    </group>
  )
}

function MilestoneStele({ memory, index, position, active, onSelect }) {
  const plaque = useMemo(
    () => getPlaqueTexture(String(index + 1).padStart(2, '0'), memory.year),
    [index, memory.year],
  )
  const color = ['#3155E7', '#F05A3C', '#D4E548', '#E78AB6'][index % 4]
  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.(memory.id)
      }}
    >
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.24, 1.55]} />
        <meshStandardMaterial color="#202126" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.08, 2.25, 1.08]} />
        <meshStandardMaterial color={active ? '#3155E7' : '#f2efe7'} roughness={0.62} />
      </mesh>
      {/* Crisp numbered front plaque */}
      <mesh position={[0, 1.48, 0.55]}>
        <planeGeometry args={[0.92, 0.42]} />
        <meshBasicMaterial map={plaque} />
      </mesh>
      <Float speed={1.3} floatIntensity={0.25}>
        <mesh position={[0, 3.05, 0]} castShadow>
          <sphereGeometry args={[active ? 0.54 : 0.38, 28, 28]} />
          <meshStandardMaterial color={color} roughness={0.36} />
        </mesh>
      </Float>
    </group>
  )
}

/* SCENE 06 — MEMORY VAULT: Detailed archival colonnade with framed wall prints & stepped steles */
export function MemoryVaultRoom({ activeMemoryId, onSelectMemory }) {
  const floorTex = useMemo(() => getTerrazzoTexture('#ede7ec', 'rgba(32,33,38,0.08)', 6), [])
  const plasterTex = useMemo(() => getPlasterTexture('#f2edf1'), [])
  const vaultMural = useMemo(
    () => getWallMuralTexture('VAULT 06', 'REAL TIMELINE RECORDS', ['#E78AB6', '#D4E548', '#3155E7']),
    [],
  )
  const poster0 = useMemo(() => getGalleryPosterTexture(1), [])
  const poster1 = useMemo(() => getGalleryPosterTexture(2), [])

  return (
    <group position={[-32.2, 0, -52]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 40]} />
        <meshStandardMaterial map={floorTex} roughness={0.78} />
      </mesh>
      {/* Back gallery wall & framed archival posters */}
      <mesh position={[0, 5.2, -16.5]} receiveShadow>
        <boxGeometry args={[30, 10.4, 0.8]} />
        <meshStandardMaterial map={plasterTex} roughness={0.82} />
      </mesh>
      <mesh position={[0, 6.2, -15.95]}>
        <planeGeometry args={[14.5, 5.2]} />
        <meshBasicMaterial map={vaultMural} />
      </mesh>
      <group position={[-8.8, 4.8, -16.0]}>
        <mesh castShadow>
          <boxGeometry args={[2.3, 3.1, 0.12]} />
          <meshStandardMaterial color="#202126" />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <planeGeometry args={[2.06, 2.86]} />
          <meshBasicMaterial map={poster0} />
        </mesh>
      </group>
      <group position={[8.8, 4.8, -16.0]}>
        <mesh castShadow>
          <boxGeometry args={[2.3, 3.1, 0.12]} />
          <meshStandardMaterial color="#202126" />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <planeGeometry args={[2.06, 2.86]} />
          <meshBasicMaterial map={poster1} />
        </mesh>
      </group>

      {/* Stepped colonnade runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.2, 0.015, -4]} receiveShadow>
        <planeGeometry args={[0.16, 28]} />
        <meshStandardMaterial color="#E78AB6" />
      </mesh>

      {memories.map((m, i) => (
        <MilestoneStele
          key={m.id}
          memory={m}
          index={i}
          position={[(i % 2 === 0 ? -0.9 : 3.4) + (i % 3) * 0.35, 0, 5 - i * 3.1]}
          active={activeMemoryId === m.id}
          onSelect={onSelectMemory}
        />
      ))}
    </group>
  )
}

/* SCENE 07 — EXIT PROTOCOL: Stepped museum terrace, monumental disc & Ultramarine portal */
export function ExitProtocolRoom() {
  const ringRef = useRef()
  const floorTex = useMemo(() => getTerrazzoTexture('#f0e8dc', 'rgba(32,33,38,0.08)', 7), [])

  useFrame((_, dt) => {
    if (ringRef.current) ringRef.current.rotation.z += dt * 0.12
  })

  return (
    <group position={[34.5, 0, -52]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} receiveShadow>
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial map={floorTex} roughness={0.78} />
      </mesh>

      {/* Stepped ceremonial platform beneath portal */}
      <mesh position={[0, 0.22, -8]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 0.44, 5.2]} />
        <meshStandardMaterial color="#e5ddd0" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.52, -8]} castShadow receiveShadow>
        <boxGeometry args={[10.4, 0.28, 3.6]} />
        <meshStandardMaterial color="#202126" roughness={0.55} />
      </mesh>

      {/* Sculptural ink pylons flanking the terrace */}
      {[-9.5, 9.5].map((px) => (
        <mesh key={px} position={[px, 4.2, -5.5]} castShadow>
          <cylinderGeometry args={[0.35, 0.6, 8.4, 16]} />
          <meshStandardMaterial color="#202126" roughness={0.52} />
        </mesh>
      ))}

      {/* Huge Vermilion solar disc installation with secondary Bauhaus arcs */}
      <mesh position={[0, 6.8, -16.5]}>
        <circleGeometry args={[9.0, 64]} />
        <meshStandardMaterial color="#F05A3C" roughness={0.55} />
      </mesh>
      <mesh position={[-7.2, 10.6, -15.8]}>
        <circleGeometry args={[2.8, 48]} />
        <meshStandardMaterial color="#D4E548" roughness={0.55} />
      </mesh>
      <mesh position={[7.6, 4.2, -15.8]}>
        <circleGeometry args={[3.2, 48]} />
        <meshStandardMaterial color="#E78AB6" roughness={0.55} />
      </mesh>

      {/* Ultramarine monumental exit portal — click ring to celebrate! */}
      <group
        position={[0, 0.64, -8]}
        onClick={(e) => {
          e.stopPropagation()
          fireConfetti(window.innerWidth / 2, window.innerHeight / 2, 32)
        }}
      >
        <mesh position={[-3.3, 3.5, 0]} castShadow>
          <boxGeometry args={[0.72, 7, 0.72]} />
          <meshStandardMaterial color="#3155E7" roughness={0.44} />
        </mesh>
        <mesh position={[3.3, 3.5, 0]} castShadow>
          <boxGeometry args={[0.72, 7, 0.72]} />
          <meshStandardMaterial color="#3155E7" roughness={0.44} />
        </mesh>
        <mesh position={[0, 7.1, 0]} castShadow>
          <boxGeometry args={[8.5, 0.76, 0.84]} />
          <meshStandardMaterial color="#3155E7" roughness={0.44} />
        </mesh>
        <mesh ref={ringRef} position={[0, 3.8, -0.3]}>
          <torusGeometry args={[2.95, 0.085, 16, 64]} />
          <meshStandardMaterial color="#202126" roughness={0.45} />
        </mesh>
      </group>

      {/* Minimalist concrete terrace benches */}
      {[-5.6, 5.6].map((bx) => (
        <mesh key={bx} position={[bx, 0.45, -1.5]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 0.42, 0.85]} />
          <meshStandardMaterial color="#dbd2c3" roughness={0.68} />
        </mesh>
      ))}
    </group>
  )
}
