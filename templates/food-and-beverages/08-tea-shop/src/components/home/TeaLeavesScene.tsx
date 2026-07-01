import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ----------------------------------------------------------------
   Drifting, tumbling loose tea-leaves rendered with an InstancedMesh.
   Leaves rise on a gentle current, sway side to side and tumble in 3D,
   recycling from top back to the bottom. Jade + honey + copper tones,
   lit warm against the pine-ink fog. Mouse moves the whole field
   for a soft parallax. One hero moment — kept light and recyclable.
   ---------------------------------------------------------------- */

const PALETTE = ['#3FB286', '#5FC79B', '#2E9070', '#DDA049', '#B87333']

interface LeafState {
  x: number; y: number; z: number
  rx: number; ry: number; rz: number
  drx: number; dry: number; drz: number
  speed: number; sway: number; swaySpeed: number; phase: number
  scale: number
}

function makeLeafGeometry() {
  // a pointed oval leaf shape
  const s = new THREE.Shape()
  s.moveTo(0, -0.6)
  s.bezierCurveTo(0.42, -0.35, 0.36, 0.35, 0, 0.62)
  s.bezierCurveTo(-0.36, 0.35, -0.42, -0.35, 0, -0.6)
  const geo = new THREE.ShapeGeometry(s, 14)
  geo.center()
  return geo
}

function LeafField({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const geometry = useMemo(makeLeafGeometry, [])

  const SPAN_X = 11
  const TOP = 7
  const BOTTOM = -7

  const leaves = useMemo<LeafState[]>(() => {
    const arr: LeafState[] = []
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * SPAN_X,
        y: BOTTOM + Math.random() * (TOP - BOTTOM),
        z: (Math.random() - 0.5) * 6 - 1,
        rx: Math.random() * Math.PI, ry: Math.random() * Math.PI, rz: Math.random() * Math.PI,
        drx: (Math.random() - 0.5) * 0.9,
        dry: (Math.random() - 0.5) * 1.1,
        drz: (Math.random() - 0.5) * 0.7,
        speed: 0.35 + Math.random() * 0.6,
        sway: 0.4 + Math.random() * 1.1,
        swaySpeed: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        scale: 0.32 + Math.random() * 0.5,
      })
    }
    return arr
  }, [count])

  // per-instance colour (set once)
  const colorArray = useMemo(() => {
    const c = new THREE.Color()
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      c.set(PALETTE[Math.floor(Math.random() * PALETTE.length)])
      a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b
    }
    return a
  }, [count])

  useFrame((state, delta) => {
    const mesh = meshRef.current
    if (!mesh) return
    const t = state.clock.elapsedTime
    const d = Math.min(delta, 0.05) // clamp on tab refocus

    for (let i = 0; i < leaves.length; i++) {
      const l = leaves[i]
      l.y += l.speed * d
      l.rx += l.drx * d
      l.ry += l.dry * d
      l.rz += l.drz * d
      if (l.y > TOP) {
        l.y = BOTTOM
        l.x = (Math.random() - 0.5) * SPAN_X
        l.z = (Math.random() - 0.5) * 6 - 1
      }
      const x = l.x + Math.sin(t * l.swaySpeed + l.phase) * l.sway
      dummy.position.set(x, l.y, l.z)
      dummy.rotation.set(l.rx, l.ry, l.rz)
      dummy.scale.setScalar(l.scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true

    // soft parallax toward pointer
    if (groupRef.current) {
      groupRef.current.rotation.y += (state.pointer.x * 0.28 - groupRef.current.rotation.y) * 0.04
      groupRef.current.rotation.x += (-state.pointer.y * 0.18 - groupRef.current.rotation.x) * 0.04
    }
  })

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, undefined, count]}
        frustumCulled={false}
      >
        <meshStandardMaterial
          side={THREE.DoubleSide}
          roughness={0.55}
          metalness={0.1}
          transparent
          opacity={0.92}
        />
        {/* per-instance colour — enables USE_INSTANCING_COLOR automatically */}
        <instancedBufferAttribute attach="instanceColor" args={[colorArray, 3]} />
      </instancedMesh>
    </group>
  )
}

export default function TeaLeavesScene({ count = 46 }: { count?: number }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 9], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <fog attach="fog" args={['#0A1714', 7, 17]} />
      <ambientLight intensity={0.6} color="#bfead4" />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#f4d599" />
      <pointLight position={[-6, -2, 3]} intensity={1.1} color="#3FB286" />
      <LeafField count={count} />
    </Canvas>
  )
}
