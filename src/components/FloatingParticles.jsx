import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// All animation on GPU — zero JS per-frame cost
const vertexShader = `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.08 + aPhase * 6.28) * 1.5;
    pos.y += cos(uTime * 0.12 + aPhase * 3.14) * 1.0;
    pos.z += sin(uTime * 0.05 + aPhase * 9.42) * 0.8;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mvPosition.z;
    gl_PointSize = aSize * (300.0 / max(dist, 1.0));
    gl_Position = projectionMatrix * mvPosition;

    vAlpha = smoothstep(120.0, 20.0, dist) * smoothstep(0.5, 3.0, dist);
  }
`

const fragmentShader = `
  varying float vAlpha;
  uniform vec3 uColor;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, glow * vAlpha * 0.9);
  }
`

export default function FloatingParticles({ count = 3000, spread = 120, color = '#8b5cf6' }) {
  const ref = useRef()

  const { positions, sizes, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const phases = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * spread
      positions[i3 + 1] = (Math.random() - 0.5) * spread * 0.5
      positions[i3 + 2] = (Math.random() - 0.5) * spread - spread * 0.2
      sizes[i] = Math.random() * 4 + 0.5
      phases[i] = Math.random()
    }

    return { positions, sizes, phases }
  }, [count, spread])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(color) },
  }), [color])

  useFrame((state) => {
    if (ref.current) {
      ref.current.material.uniforms.uTime.value = state.clock.getElapsedTime()
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={count} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={count} array={phases} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
