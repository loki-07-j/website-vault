import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* Drifting "spice flecks" — instanced for performance. Ambient, not a centrepiece. */
function SpiceFlecks({ count = 90 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const flecks = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 13,
        y: (Math.random() - 0.5) * 8,
        z: (Math.random() - 0.5) * 5,
        speed: 0.15 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        scale: 0.03 + Math.random() * 0.1,
      })),
    [count],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    flecks.forEach((f, i) => {
      dummy.position.set(f.x, f.y + Math.sin(t * f.speed + f.phase) * 0.5, f.z)
      dummy.rotation.set(t * f.speed, t * f.speed * 0.6, f.phase)
      dummy.scale.setScalar(f.scale)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#E9A23B" emissive="#C9852A" emissiveIntensity={0.55} roughness={0.5} flatShading />
    </instancedMesh>
  )
}

/* Subtle camera parallax following the pointer */
function Rig() {
  useFrame((state) => {
    state.camera.position.x += (state.pointer.x * 1.6 - state.camera.position.x) * 0.03
    state.camera.position.y += (state.pointer.y * 1.0 - state.camera.position.y) * 0.03
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function SpiceScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 3]} intensity={2.8} color="#F7C766" />
      <directionalLight position={[-5, -2, 1]} intensity={1.2} color="#C0392B" />
      <SpiceFlecks />
      <Rig />
    </Canvas>
  )
}
