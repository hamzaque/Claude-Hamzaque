import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const geoCreators = {
  torus: () => new THREE.TorusGeometry(1, 0.35, 16, 32),
  octahedron: () => new THREE.OctahedronGeometry(1, 0),
  icosahedron: () => new THREE.IcosahedronGeometry(1, 0),
  dodecahedron: () => new THREE.DodecahedronGeometry(1, 0),
  cone: () => new THREE.ConeGeometry(1, 2.2, 6),
  torusKnot: () => new THREE.TorusKnotGeometry(1, 0.35, 64, 8),
  tetrahedron: () => new THREE.TetrahedronGeometry(1.2, 0),
}

export default function FloatingGeometry({ position, geometry, color, scale = 1, speed = 1 }) {
  const meshRef = useRef()
  const geo = useMemo(() => geoCreators[geometry](), [geometry])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime() * speed
    meshRef.current.rotation.x = t * 0.15
    meshRef.current.rotation.y = t * 0.1
    meshRef.current.rotation.z = t * 0.07
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale} geometry={geo}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.2}
        wireframe
        transparent
        opacity={0.55}
      />
    </mesh>
  )
}
