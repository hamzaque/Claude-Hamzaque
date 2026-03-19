import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function FloatingParticles({ count = 2000 }) {
  const meshRef = useRef()

  const { positions, colors, scales, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const velocities = new Float32Array(count * 3)

    const palette = [
      new THREE.Color('#a78bfa'),
      new THREE.Color('#7c3aed'),
      new THREE.Color('#22d3ee'),
      new THREE.Color('#f472b6'),
      new THREE.Color('#c4b5fd'),
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 30
      positions[i3 + 1] = (Math.random() - 0.5) * 20
      positions[i3 + 2] = (Math.random() - 0.5) * 30 - 5

      const color = palette[Math.floor(Math.random() * palette.length)]
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b

      scales[i] = Math.random() * 0.03 + 0.005

      velocities[i3] = (Math.random() - 0.5) * 0.002
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.002
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.001
    }

    return { positions, colors, scales, velocities }
  }, [count])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      positions[i3] += velocities[i3] + Math.sin(time * 0.5 + i) * 0.0005
      positions[i3 + 1] += velocities[i3 + 1] + Math.cos(time * 0.3 + i) * 0.0005
      positions[i3 + 2] += velocities[i3 + 2]

      // Wrap around
      for (let j = 0; j < 3; j++) {
        const bound = j === 2 ? 15 : (j === 1 ? 10 : 15)
        if (positions[i3 + j] > bound) positions[i3 + j] = -bound
        if (positions[i3 + j] < -bound) positions[i3 + j] = bound
      }

      dummy.position.set(positions[i3], positions[i3 + 1], positions[i3 + 2])
      const pulse = 1 + Math.sin(time * 2 + i * 0.1) * 0.3
      dummy.scale.setScalar(scales[i] * pulse)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }

    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#a78bfa" transparent opacity={0.6} />
    </instancedMesh>
  )
}
