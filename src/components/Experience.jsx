import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import FloatingParticles from './FloatingParticles'
import FloatingGeometry from './FloatingGeometry'
import GridFloor from './GridFloor'

export default function Experience({ started, section }) {
  const mouse = useRef({ x: 0, y: 0 })

  const cameraPositions = useMemo(() => [
    { pos: [0, 0, 8], rot: [0, 0, 0] },
    { pos: [0, 2, 6], rot: [-0.1, 0, 0] },
    { pos: [0, 0.5, 5], rot: [0, 0.3, 0] },
    { pos: [0, 1, 7], rot: [-0.05, -0.2, 0] },
  ], [])

  useFrame((state) => {
    if (!started) return

    // Mouse parallax
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, state.pointer.x * 0.3, 0.05)
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, state.pointer.y * 0.2, 0.05)

    const target = cameraPositions[section]
    const t = 0.02

    const targetPos = new THREE.Vector3(
      target.pos[0] + mouse.current.x,
      target.pos[1] + mouse.current.y,
      target.pos[2]
    )

    state.camera.position.lerp(targetPos, t)

    const targetQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(...target.rot)
    )
    state.camera.quaternion.slerp(targetQuat, t)

    const time = state.clock.getElapsedTime()
    state.camera.position.y += Math.sin(time * 0.5) * 0.002
    state.camera.position.x += Math.sin(time * 0.3) * 0.001
  })

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.3} color="#a78bfa" />
      <directionalLight position={[-5, 3, -5]} intensity={0.2} color="#22d3ee" />
      <pointLight position={[0, 2, 0]} intensity={0.5} color="#7c3aed" distance={15} />

      <FloatingParticles count={2000} />
      <GridFloor />

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <FloatingGeometry position={[-4, 2, -3]} geometry="torus" color="#a78bfa" scale={0.6} />
      </Float>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <FloatingGeometry position={[4, -1, -4]} geometry="octahedron" color="#22d3ee" scale={0.5} />
      </Float>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.4}>
        <FloatingGeometry position={[-3, -2, -2]} geometry="icosahedron" color="#f472b6" scale={0.4} />
      </Float>
      <Float speed={1} rotationIntensity={0.5} floatIntensity={0.3}>
        <FloatingGeometry position={[3, 3, -5]} geometry="dodecahedron" color="#a78bfa" scale={0.35} />
      </Float>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
        <FloatingGeometry position={[5, 1, -6]} geometry="torus" color="#7c3aed" scale={0.3} />
      </Float>
      <Float speed={1.3} rotationIntensity={0.6} floatIntensity={0.7}>
        <FloatingGeometry position={[-5, 0, -5]} geometry="cone" color="#22d3ee" scale={0.45} />
      </Float>
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <FloatingGeometry position={[0, -3, -4]} geometry="torusKnot" color="#f472b6" scale={0.25} />
      </Float>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.5}>
        <FloatingGeometry position={[-2, 4, -7]} geometry="octahedron" color="#a78bfa" scale={0.5} />
      </Float>
      <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.4}>
        <FloatingGeometry position={[6, -2, -8]} geometry="icosahedron" color="#22d3ee" scale={0.6} />
      </Float>

      <OrbitingRing radius={6} speed={0.1} color="#a78bfa" />
      <OrbitingRing radius={8} speed={-0.07} color="#22d3ee" />
      <OrbitingRing radius={10} speed={0.04} color="#f472b6" />

      <ConnectingLines />

      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <Vignette darkness={0.7} offset={0.2} />
      </EffectComposer>
    </>
  )
}

function OrbitingRing({ radius, speed, color }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.5) * 0.1
    ref.current.rotation.z = t * speed
  })

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.005, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.15} />
    </mesh>
  )
}

function ConnectingLines() {
  const ref = useRef()
  const lineCount = 8

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(lineCount * 6)
    const colors = new Float32Array(lineCount * 6)
    const palette = [
      [0.655, 0.545, 0.98],
      [0.133, 0.827, 0.933],
      [0.957, 0.447, 0.714],
    ]

    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6
      positions[i6] = (Math.random() - 0.5) * 20
      positions[i6 + 1] = (Math.random() - 0.5) * 12
      positions[i6 + 2] = -Math.random() * 15 - 3
      positions[i6 + 3] = (Math.random() - 0.5) * 20
      positions[i6 + 4] = (Math.random() - 0.5) * 12
      positions[i6 + 5] = -Math.random() * 15 - 3

      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i6] = c[0]; colors[i6 + 1] = c[1]; colors[i6 + 2] = c[2]
      colors[i6 + 3] = c[0]; colors[i6 + 4] = c[1]; colors[i6 + 5] = c[2]
    }
    return { positions, colors }
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const geo = ref.current.geometry
    const pos = geo.attributes.position.array
    const t = state.clock.getElapsedTime()

    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6
      pos[i6 + 1] += Math.sin(t * 0.3 + i) * 0.003
      pos[i6 + 4] += Math.cos(t * 0.2 + i) * 0.003
    }
    geo.attributes.position.needsUpdate = true
  })

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={lineCount * 2}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={lineCount * 2}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={0.08} />
    </lineSegments>
  )
}
