import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function GridFloor({ size = 200, yPos = -6, color = '#8b5cf6' }) {
  const meshRef = useRef()

  const gridShader = useMemo(() => ({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec2 vWorldXZ;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldXZ = worldPos.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec2 vWorldXZ;

      void main() {
        // Large grid
        vec2 grid1 = abs(fract(vWorldXZ * 0.1 - 0.5) - 0.5) / fwidth(vWorldXZ * 0.1);
        float line1 = 1.0 - min(min(grid1.x, grid1.y), 1.0);

        // Fine grid
        vec2 grid2 = abs(fract(vWorldXZ * 0.5 - 0.5) - 0.5) / fwidth(vWorldXZ * 0.5);
        float line2 = 1.0 - min(min(grid2.x, grid2.y), 1.0);

        float dist = length(vWorldXZ);
        float fade = smoothstep(80.0, 5.0, dist);

        float pulse = 0.7 + 0.3 * sin(dist * 0.08 - uTime * 0.4);
        float scanline = smoothstep(0.0, 3.0, abs(mod(vWorldXZ.y + uTime * 2.0, 40.0) - 20.0));

        float alpha = (line1 * 0.25 + line2 * 0.08) * fade * pulse * scanline;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  }), [color])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime()
    }
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, yPos, -30]}>
      <planeGeometry args={[size, size, 1, 1]} />
      <shaderMaterial attach="material" args={[gridShader]} />
    </mesh>
  )
}
