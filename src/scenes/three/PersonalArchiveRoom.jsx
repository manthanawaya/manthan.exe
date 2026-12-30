import { useMemo, useState } from 'react'
import { Float, Html } from '@react-three/drei'
import { ManOS } from '../../components/ManOS'
import { useArchive } from '../../context/ArchiveContext'
import { useSound } from '../../hooks/useSound'
import {
  getCheckeredRugTexture,
  getGalleryPosterTexture,
  getKeyboardTexture,
  getPlasterTexture,
  getTerrazzoTexture,
  getVentTexture,
  getWallMuralTexture,
} from './surfaceTextures'

export function PersonalArchiveRoom() {
  const { scene, pcFocused, setPcFocused, setHoveredObject, soundOn } = useArchive()
  const play = useSound(soundOn)
  const active = scene === 'about'
  const [lampOn, setLampOn] = useState(true)

  const floorTex = useMemo(() => getTerrazzoTexture('#ebe4d6', 'rgba(32,33,38,0.09)', 5), [])
  const plasterTex = useMemo(() => getPlasterTexture('#f2efe7'), [])
  const kbTex = useMemo(() => getKeyboardTexture(), [])
  const ventTex = useMemo(() => getVentTexture(), [])
  const rugTex = useMemo(() => getCheckeredRugTexture('#202126', '#F2EFE7'), [])
  const muralTex = useMemo(
    () => getWallMuralTexture('MAN.OS', 'PERSONAL ARCHIVE // 03', ['#3155E7', '#F05A3C', '#D4E548']),
    [],
  )
  const poster0 = useMemo(() => getGalleryPosterTexture(0), [])
  const poster3 = useMemo(() => getGalleryPosterTexture(3), [])

  const zoomToPC = (e) => {
    e.stopPropagation()
    if (!pcFocused) {
      play('click')
      setPcFocused(true)
    }
  }

  return (
    <group position={[-34, 0, -2]}>
      {/* Warm terrazzo floor + bold checkered studio rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[32, 32]} />
        <meshStandardMaterial map={floorTex} roughness={0.78} />
      </mesh>
      <mesh position={[2.4, 0.015, 0.4]} rotation={[-Math.PI / 2, 0, -0.08]} receiveShadow>
        <planeGeometry args={[9.4, 5.8]} />
        <meshStandardMaterial map={rugTex} roughness={0.9} />
      </mesh>

      {/* Plaster back wall with bold Bauhaus MAN.OS mural */}
      <mesh position={[0, 5.4, -9.2]} receiveShadow>
        <boxGeometry args={[32, 10.8, 0.8]} />
        <meshStandardMaterial map={plasterTex} roughness={0.82} />
      </mesh>
      <mesh position={[2.2, 6.2, -8.72]}>
        <planeGeometry args={[14.5, 5.4]} />
        <meshBasicMaterial map={muralTex} />
      </mesh>
      <mesh position={[0, 0.25, -8.72]}>
        <boxGeometry args={[32, 0.5, 0.16]} />
        <meshStandardMaterial color="#202126" roughness={0.6} />
      </mesh>

      {/* Framed studio posters flanking mural */}
      <group position={[-7.2, 4.9, -8.7]}>
        <mesh castShadow>
          <boxGeometry args={[2.1, 2.9, 0.1]} />
          <meshStandardMaterial color="#202126" />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[1.88, 2.66]} />
          <meshBasicMaterial map={poster0} />
        </mesh>
      </group>
      <group position={[11.2, 4.9, -8.7]}>
        <mesh castShadow>
          <boxGeometry args={[2.1, 2.9, 0.1]} />
          <meshStandardMaterial color="#202126" />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[1.88, 2.66]} />
          <meshBasicMaterial map={poster3} />
        </mesh>
      </group>

      {/* Bookshelf tower with colorful art books */}
      <group position={[7.4, 0, -4.8]} rotation={[0, -0.32, 0]}>
        <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 4.2, 0.85]} />
          <meshStandardMaterial color="#202126" roughness={0.55} />
        </mesh>
        {[0.8, 1.8, 2.8, 3.6].map((y, row) => (
          <group key={y} position={[0, y, 0.1]}>
            {[0, 1, 2, 3, 4].map((k) => (
              <mesh key={k} position={[-0.92 + k * 0.44, 0.25, 0.1]} castShadow>
                <boxGeometry args={[0.32, 0.56 + ((row + k) % 2) * 0.18, 0.5]} />
                <meshStandardMaterial
                  color={['#F05A3C', '#3155E7', '#D4E548', '#E78AB6', '#f2efe7'][(row + k) % 5]}
                  roughness={0.52}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Sculptural potted geometric cactus */}
      <group position={[-2.9, 0, -1.8]}>
        <mesh position={[0, 0.48, 0]} castShadow>
          <cylinderGeometry args={[0.62, 0.46, 0.96, 20]} />
          <meshStandardMaterial color="#F05A3C" roughness={0.52} />
        </mesh>
        <mesh position={[0, 1.45, 0]} castShadow>
          <capsuleGeometry args={[0.28, 1.15, 8, 16]} />
          <meshStandardMaterial color="#4b8b5b" roughness={0.62} />
        </mesh>
        <mesh position={[0.42, 1.55, 0]} rotation={[0, 0, -0.55]} castShadow>
          <capsuleGeometry args={[0.16, 0.52, 8, 16]} />
          <meshStandardMaterial color="#4b8b5b" roughness={0.62} />
        </mesh>
      </group>

      {/* Interactive Zoomable Vintage Workstation */}
      <group position={[2.4, 0, 0.1]} rotation={[0, -0.14, 0]}>
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.4, 0.22, 2.8]} />
          <meshStandardMaterial color="#202126" roughness={0.48} />
        </mesh>
        {[-2.65, 2.65].map((lx) => (
          <mesh key={lx} position={[lx, 0.5, 0]} castShadow>
            <boxGeometry args={[0.24, 1.02, 2.25]} />
            <meshStandardMaterial color="#3155E7" roughness={0.5} />
          </mesh>
        ))}

        {/* Desktop PC horizontal chassis */}
        <mesh
          position={[0, 1.38, -0.35]}
          castShadow
          receiveShadow
          onClick={zoomToPC}
        >
          <boxGeometry args={[3.0, 0.44, 1.88]} />
          <meshStandardMaterial color="#e0d8c6" roughness={0.58} />
        </mesh>
        <mesh position={[0.78, 1.38, 0.6]}>
          <boxGeometry args={[0.88, 0.07, 0.03]} />
          <meshStandardMaterial color="#202126" />
        </mesh>
        <mesh position={[-1.08, 1.38, 0.6]}>
          <boxGeometry args={[0.16, 0.1, 0.03]} />
          <meshStandardMaterial color="#F05A3C" />
        </mesh>

        {/* CLICKABLE CRT MONITOR — zooms camera cleanly to the screen */}
        <group
          position={[0, 2.54, -0.28]}
          onClick={zoomToPC}
          onPointerOver={(e) => {
            e.stopPropagation()
            if (!pcFocused) setHoveredObject('Click CRT to zoom into MAN.OS')
          }}
          onPointerOut={() => setHoveredObject(null)}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[3.15, 2.34, 1.98]} />
            <meshStandardMaterial color="#e6dfd0" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0, -1.18]} castShadow>
            <boxGeometry args={[2.24, 1.68, 0.56]} />
            <meshStandardMaterial map={ventTex} roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.05, 1.0]}>
            <boxGeometry args={[2.86, 2.06, 0.05]} />
            <meshStandardMaterial color="#202126" roughness={0.44} />
          </mesh>

          {/* Subtle pulsing cue label when NOT zoomed */}
          {active && !pcFocused ? (
            <Html position={[0, 1.55, 0.7]} center distanceFactor={8}>
              <button
                type="button"
                className="zoom-cta-chip"
                onClick={zoomToPC}
              >
                Click Monitor · Zoom into MAN.OS
              </button>
            </Html>
          ) : null}

          {active ? (
            <Html
              transform
              occlude={false}
              position={[0, 0.05, 1.035]}
              distanceFactor={pcFocused ? 2.15 : 1.78}
              style={{
                width: '560px',
                height: '416px',
                pointerEvents: pcFocused ? 'auto' : 'none',
              }}
            >
              <ManOS active={active} />
            </Html>
          ) : (
            <mesh position={[0, 0.05, 1.035]}>
              <planeGeometry args={[2.6, 1.88]} />
              <meshStandardMaterial color="#3155E7" roughness={0.35} />
            </mesh>
          )}
        </group>

        {/* Mechanical Keyboard */}
        <group position={[-0.25, 1.22, 0.92]} rotation={[0.1, 0, 0]} onClick={zoomToPC}>
          <mesh castShadow>
            <boxGeometry args={[2.4, 0.12, 0.8]} />
            <meshStandardMaterial color="#dfd8c8" roughness={0.56} />
          </mesh>
          <mesh position={[0, 0.065, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.24, 0.68]} />
            <meshBasicMaterial map={kbTex} />
          </mesh>
        </group>

        {/* Chartreuse desk pad + vintage mouse */}
        <mesh position={[1.58, 1.17, 0.9]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.96, 0.84]} />
          <meshStandardMaterial color="#D4E548" roughness={0.75} />
        </mesh>
        <mesh position={[1.58, 1.23, 0.9]} castShadow>
          <boxGeometry args={[0.32, 0.12, 0.5]} />
          <meshStandardMaterial color="#e6dfd0" roughness={0.5} />
        </mesh>

        {/* Stacked floppy disks */}
        {['#3155E7', '#F05A3C', '#E78AB6'].map((col, i) => (
          <mesh
            key={col}
            position={[-2.2, 1.2 + i * 0.06, 0.35]}
            rotation={[0, 0.14 * (i - 1), 0]}
            castShadow
          >
            <boxGeometry args={[0.74, 0.05, 0.78]} />
            <meshStandardMaterial color={col} roughness={0.5} />
          </mesh>
        ))}

        {/* Ceramic mug */}
        <mesh position={[-2.2, 1.36, -0.58]} castShadow>
          <cylinderGeometry args={[0.21, 0.18, 0.4, 24]} />
          <meshStandardMaterial color="#F2EFE7" roughness={0.38} />
        </mesh>

        {/* INTERACTIVE DESK LAMP — click to toggle warm spotlight */}
        <group
          position={[2.32, 1.16, -0.45]}
          onClick={(e) => {
            e.stopPropagation()
            play('click')
            setLampOn((v) => !v)
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            setHoveredObject(`Desk Lamp (${lampOn ? 'Click to switch off' : 'Click to switch on'})`)
          }}
          onPointerOut={() => setHoveredObject(null)}
        >
          <mesh position={[0, 0.06, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.38, 0.12, 24]} />
            <meshStandardMaterial color="#202126" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.75, 0]} rotation={[0, 0, 0.18]}>
            <cylinderGeometry args={[0.045, 0.045, 1.42, 12]} />
            <meshStandardMaterial color="#202126" />
          </mesh>
          <mesh position={[-0.28, 1.44, 0]} rotation={[0, 0, 0.42]} castShadow>
            <coneGeometry args={[0.44, 0.4, 24]} />
            <meshStandardMaterial
              color="#F05A3C"
              emissive={lampOn ? '#ffb86b' : '#000000'}
              emissiveIntensity={lampOn ? 0.35 : 0}
              roughness={0.4}
            />
          </mesh>
          {lampOn ? (
            <pointLight position={[-0.35, 1.1, 0.3]} color="#ffd59e" intensity={6} distance={8} />
          ) : null}
        </group>
      </group>

      {/* Subtle floating pop-art accent */}
      <Float speed={1.2} floatIntensity={0.4}>
        <mesh position={[-3.4, 4.6, -4.6]} rotation={[0.1, 0.4, 0.08]} castShadow>
          <boxGeometry args={[1.15, 1.3, 0.14]} />
          <meshStandardMaterial color="#E78AB6" roughness={0.45} />
        </mesh>
      </Float>
    </group>
  )
}
