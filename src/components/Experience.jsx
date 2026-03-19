import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import FloatingParticles from './FloatingParticles'
import FloatingGeometry from './FloatingGeometry'
import GridFloor from './GridFloor'

function useIsMobile() {
  const [mobile, setMobile] = useState(window.innerWidth < 768)
  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return mobile
}

export default function Experience({ started, section }) {
  const isMobile = useIsMobile()
  const mouse = useRef({ x: 0, y: 0 })

  // Camera travels through a vast space
  const cameraPositions = useMemo(() => [
    { pos: [0, 2, 28], rot: [0, 0, 0] },          // Home — wide open entrance
    { pos: [0, 8, 0], rot: [-0.15, 0, 0] },        // Work — elevated overview
    { pos: [-8, 3, -30], rot: [0, 0.2, 0] },       // About — side perspective
    { pos: [0, 14, -55], rot: [-0.1, 0, 0] },      // Contact — ascended view
  ], [])

  useFrame((state) => {
    if (!started) return

    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, state.pointer.x * 0.5, 0.04)
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, state.pointer.y * 0.3, 0.04)

    const target = cameraPositions[section]
    const lerpSpeed = 0.025

    const targetPos = new THREE.Vector3(
      target.pos[0] + mouse.current.x,
      target.pos[1] + mouse.current.y,
      target.pos[2]
    )

    state.camera.position.lerp(targetPos, lerpSpeed)

    const targetQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(...target.rot)
    )
    state.camera.quaternion.slerp(targetQuat, lerpSpeed)

    // Gentle breathing motion
    const time = state.clock.getElapsedTime()
    state.camera.position.y += Math.sin(time * 0.4) * 0.003
    state.camera.position.x += Math.sin(time * 0.25) * 0.002
  })

  return (
    <>
      {/* Lighting — dramatic and bold */}
      <ambientLight intensity={0.12} />
      <directionalLight position={[10, 10, 10]} intensity={0.6} color="#8b5cf6" />
      <directionalLight position={[-10, 5, -20]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[0, 5, 10]} intensity={1.2} color="#7c3aed" distance={40} />
      <pointLight position={[0, 3, -30]} intensity={0.8} color="#00ff88" distance={35} />
      <pointLight position={[5, 8, -55]} intensity={0.9} color="#ff3366" distance={30} />
      <pointLight position={[-15, 10, -15]} intensity={0.6} color="#00ff88" distance={25} />

      {/* Deep starfield background */}
      <Starfield count={isMobile ? 2000 : 6000} />

      {/* Particle layers — reduced on mobile */}
      <FloatingParticles count={isMobile ? 800 : 2500} spread={140} color="#8b5cf6" />
      <FloatingParticles count={isMobile ? 500 : 1500} spread={100} color="#00d4ff" />
      {!isMobile && <FloatingParticles count={800} spread={80} color="#00ff88" />}

      {/* Expansive grid floors */}
      <GridFloor size={isMobile ? 150 : 250} yPos={-6} color="#8b5cf6" />
      {!isMobile && <GridFloor size={200} yPos={20} color="#00d4ff" />}

      {/* Geometry spread across the entire journey */}
      {/* === ZONE 1: Home (z ~20-30) === */}
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <FloatingGeometry position={[-6, 4, 22]} geometry="torus" color="#8b5cf6" scale={1.2} speed={0.8} />
      </Float>
      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.5}>
        <FloatingGeometry position={[8, -2, 18]} geometry="octahedron" color="#00d4ff" scale={0.9} speed={1.2} />
      </Float>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.6}>
        <FloatingGeometry position={[-10, 0, 15]} geometry="icosahedron" color="#00ff88" scale={0.7} speed={0.6} />
      </Float>
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.4}>
        <FloatingGeometry position={[12, 6, 25]} geometry="tetrahedron" color="#ff3366" scale={0.8} speed={1} />
      </Float>

      {/* === ZONE 2: Transition (z ~5-15) === */}
      <Float speed={0.6} rotationIntensity={0.6} floatIntensity={0.7}>
        <FloatingGeometry position={[15, 3, 8]} geometry="dodecahedron" color="#8b5cf6" scale={1.5} speed={0.5} />
      </Float>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.5}>
        <FloatingGeometry position={[-12, 8, 5]} geometry="torusKnot" color="#00d4ff" scale={0.6} speed={0.9} />
      </Float>
      <Float speed={0.9} rotationIntensity={0.4} floatIntensity={0.6}>
        <FloatingGeometry position={[6, -4, 10]} geometry="torus" color="#ff3366" scale={0.8} speed={1.1} />
      </Float>

      {/* === ZONE 3: Work area (z ~-5 to 5) === */}
      <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.8}>
        <FloatingGeometry position={[-18, 10, -5]} geometry="icosahedron" color="#00ff88" scale={1.8} speed={0.4} />
      </Float>
      <Float speed={0.7} rotationIntensity={0.3} floatIntensity={0.4}>
        <FloatingGeometry position={[14, 5, -8]} geometry="octahedron" color="#8b5cf6" scale={1.1} speed={0.7} />
      </Float>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <FloatingGeometry position={[-5, -3, 0]} geometry="tetrahedron" color="#00d4ff" scale={0.5} speed={1.3} />
      </Float>

      {/* === ZONE 4: About area (z ~-25 to -35) === */}
      <Float speed={0.5} rotationIntensity={0.6} floatIntensity={0.9}>
        <FloatingGeometry position={[-20, 5, -28]} geometry="torus" color="#ff3366" scale={2} speed={0.3} />
      </Float>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
        <FloatingGeometry position={[10, 0, -32]} geometry="dodecahedron" color="#00ff88" scale={1.2} speed={0.8} />
      </Float>
      <Float speed={0.8} rotationIntensity={0.5} floatIntensity={0.7}>
        <FloatingGeometry position={[0, 8, -25]} geometry="torusKnot" color="#8b5cf6" scale={0.9} speed={0.6} />
      </Float>

      {/* === ZONE 5: Contact area (z ~-50 to -60) === */}
      <Float speed={0.4} rotationIntensity={0.3} floatIntensity={0.6}>
        <FloatingGeometry position={[-8, 18, -50]} geometry="icosahedron" color="#00d4ff" scale={2.5} speed={0.2} />
      </Float>
      <Float speed={1} rotationIntensity={0.4} floatIntensity={0.5}>
        <FloatingGeometry position={[12, 10, -58]} geometry="torus" color="#ff3366" scale={1.5} speed={0.5} />
      </Float>
      <Float speed={0.6} rotationIntensity={0.5} floatIntensity={0.8}>
        <FloatingGeometry position={[-15, 12, -55]} geometry="tetrahedron" color="#00ff88" scale={1.8} speed={0.4} />
      </Float>

      {/* === Distant landmarks visible throughout === */}
      {!isMobile && (
        <>
          <Float speed={0.2} rotationIntensity={0.1} floatIntensity={0.3}>
            <FloatingGeometry position={[30, 15, -20]} geometry="dodecahedron" color="#8b5cf6" scale={4} speed={0.15} />
          </Float>
          <Float speed={0.15} rotationIntensity={0.08} floatIntensity={0.2}>
            <FloatingGeometry position={[-35, 20, -45]} geometry="icosahedron" color="#00d4ff" scale={5} speed={0.1} />
          </Float>
        </>
      )}

      {/* Orbiting ring systems */}
      <group position={[0, 0, 15]}>
        <OrbitingRing radius={8} speed={0.08} color="#8b5cf6" />
        {!isMobile && <OrbitingRing radius={12} speed={-0.05} color="#00d4ff" />}
      </group>
      <group position={[0, 6, -5]}>
        <OrbitingRing radius={10} speed={0.06} color="#00ff88" />
        {!isMobile && <OrbitingRing radius={15} speed={-0.03} color="#ff3366" />}
      </group>
      {!isMobile && (
        <>
          <group position={[-5, 10, -40]}>
            <OrbitingRing radius={6} speed={0.1} color="#8b5cf6" />
            <OrbitingRing radius={9} speed={-0.07} color="#00d4ff" />
          </group>
          <group position={[0, 14, -55]}>
            <OrbitingRing radius={14} speed={0.04} color="#00ff88" />
            <OrbitingRing radius={20} speed={-0.025} color="#ff3366" />
          </group>
        </>
      )}

      {!isMobile && <ConnectingLines />}

      <EffectComposer>
        {!isMobile && (
          <Bloom
            intensity={1.8}
            luminanceThreshold={0.1}
            luminanceSmoothing={0.8}
            mipmapBlur
          />
        )}
        <Vignette darkness={0.5} offset={0.25} />
      </EffectComposer>
    </>
  )
}

// GPU starfield — thousands of tiny points, zero CPU cost
function Starfield({ count = 6000 }) {
  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 60 + Math.random() * 80
      positions[i3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = r * Math.cos(phi) - 20
      sizes[i] = Math.random() * 1.5 + 0.3
    }
    return { positions, sizes }
  }, [count])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), [])

  const ref = useRef()
  useFrame((state) => {
    if (ref.current) ref.current.material.uniforms.uTime.value = state.clock.getElapsedTime()
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={`
          attribute float aSize;
          uniform float uTime;
          varying float vAlpha;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * (100.0 / max(-mvPosition.z, 1.0));
            gl_Position = projectionMatrix * mvPosition;
            vAlpha = 0.4 + 0.6 * sin(uTime * 0.5 + position.x * 0.1 + position.y * 0.1);
          }
        `}
        fragmentShader={`
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float glow = smoothstep(0.5, 0.0, d);
            gl_FragColor = vec4(0.9, 0.95, 1.0, glow * vAlpha * 0.7);
          }
        `}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function OrbitingRing({ radius, speed, color }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.15
    ref.current.rotation.z = t * speed
  })

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.015, 16, 128]} />
      <meshBasicMaterial color={color} transparent opacity={0.35} />
    </mesh>
  )
}

function ConnectingLines() {
  const ref = useRef()
  const lineCount = 15

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(lineCount * 6)
    const colors = new Float32Array(lineCount * 6)
    const palette = [
      [0.545, 0.361, 0.965],  // violet
      [0, 0.831, 1],          // cyan
      [0, 1, 0.533],          // electric green
      [1, 0.2, 0.4],          // rose
    ]

    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6
      positions[i6] = (Math.random() - 0.5) * 50
      positions[i6 + 1] = (Math.random() - 0.5) * 30
      positions[i6 + 2] = Math.random() * -70 + 30
      positions[i6 + 3] = (Math.random() - 0.5) * 50
      positions[i6 + 4] = (Math.random() - 0.5) * 30
      positions[i6 + 5] = Math.random() * -70 + 30

      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i6] = c[0]; colors[i6 + 1] = c[1]; colors[i6 + 2] = c[2]
      colors[i6 + 3] = c[0]; colors[i6 + 4] = c[1]; colors[i6 + 5] = c[2]
    }
    return { positions, colors }
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    const t = state.clock.getElapsedTime()
    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6
      pos[i6 + 1] += Math.sin(t * 0.2 + i) * 0.004
      pos[i6 + 4] += Math.cos(t * 0.15 + i) * 0.004
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={lineCount * 2} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={lineCount * 2} array={colors} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={0.2} />
    </lineSegments>
  )
}
