import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const geometries = {
  torus: <torusGeometry args={[1, 0.3, 16, 32]} />,
  octahedron: <octahedronGeometry args={[1]} />,
  icosahedron: <icosahedronGeometry args={[1, 0]} />,
  dodecahedron: <dodecahedronGeometry args={[1, 0]} />,
  cone: <coneGeometry args={[1, 2, 6]} />,
  torusKnot: <torusKnotGeometry args={[1, 0.3, 64, 8]} />,
}

export default function FloatingGeometry({ position, geometry, color, scale = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = t * 0.15
    meshRef.current.rotation.y = t * 0.1
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometries[geometry]}
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  )
}
