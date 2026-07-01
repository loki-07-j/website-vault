import { Canvas } from '@react-three/fiber'
import { Float } from '@react-three/drei'

/**
 * Ambient 3D — a gentle drift of translucent, glossy "juice bubbles" in the
 * brand colours. Deliberately subtle: it floats around the hero media rather
 * than dominating it. Lazy-loaded and only mounted on wider, motion-allowing
 * sessions (see HeroSection).
 */

const bubbles: { position: [number, number, number]; scale: number; color: string; opacity: number }[] = [
  { position: [-2.6, 1.6, 0], scale: 0.55, color: '#FF3D7F', opacity: 0.55 },
  { position: [2.7, 1.9, -1], scale: 0.42, color: '#FF7A18', opacity: 0.5 },
  { position: [2.9, -1.4, 0.4], scale: 0.6, color: '#FFC107', opacity: 0.5 },
  { position: [-2.9, -1.2, -0.6], scale: 0.36, color: '#97D700', opacity: 0.55 },
  { position: [1.6, 2.4, 0.6], scale: 0.26, color: '#8A3FFC', opacity: 0.5 },
  { position: [-1.7, -2.4, 0.5], scale: 0.3, color: '#FF3D7F', opacity: 0.5 },
  { position: [0.2, 2.7, -0.8], scale: 0.2, color: '#FFC107', opacity: 0.5 },
  { position: [-3.4, 0.1, -0.5], scale: 0.22, color: '#FF7A18', opacity: 0.5 },
  { position: [3.4, 0.4, 0.2], scale: 0.24, color: '#97D700', opacity: 0.5 },
]

function Bubble({ position, scale, color, opacity }: (typeof bubbles)[number]) {
  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={2.4}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={opacity}
          roughness={0.08}
          metalness={0.15}
          emissive={color}
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  )
}

export default function JuiceBlobScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={2.2} color="#FF3D7F" />
      <pointLight position={[4, -2, 2]} intensity={2} color="#97D700" />
      {bubbles.map((b, i) => <Bubble key={i} {...b} />)}
    </Canvas>
  )
}
