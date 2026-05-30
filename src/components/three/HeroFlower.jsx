import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function deformGeometry(geometry) {
  const position = geometry.attributes.position
  const vertex = new THREE.Vector3()

  for (let i = 0; i < position.count; i++) {
    vertex.fromBufferAttribute(position, i)

    const normal = vertex.clone().normalize()
    const layeredNoise =
      0.11 * Math.sin(normal.y * 5.5) +
      0.08 * Math.cos(normal.x * 6.5) +
      0.06 * Math.sin(normal.z * 7.5) +
      0.05 * Math.cos((normal.x + normal.y) * 5.2)

    const petalBias =
      0.08 * Math.pow(Math.max(0, normal.y + 0.35), 1.35) +
      0.035 * Math.sin(Math.atan2(normal.z, normal.x) * 6)

    const radius = 1 + layeredNoise + petalBias

    vertex.copy(normal.multiplyScalar(radius))
    position.setXYZ(i, vertex.x, vertex.y, vertex.z)
  }

  position.needsUpdate = true
  geometry.computeVertexNormals()
  geometry.center()
  return geometry
}

export default function HeroFlower() {
  const groupRef = useRef()
  const meshRef = useRef()
  const target = useRef({ x: 0, y: 0 })

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.45, 3)
    return deformGeometry(geo)
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return

    target.current.x = state.mouse.y * 0.12
    target.current.y = state.mouse.x * 0.16

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -0.48 + target.current.x,
      0.035
    )

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -0.92 + target.current.y,
      0.04
    )

    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      0.36 - state.mouse.x * 0.08,
      0.035
    )

    meshRef.current.rotation.y += delta * 0.12
    meshRef.current.rotation.z += delta * 0.025

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      2.08 + state.mouse.x * 0.05,
      0.03
    )

    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      0.92 + state.mouse.y * 0.05,
      0.03
    )
  })

  return (
    <group ref={groupRef} position={[2.08, 0.92, 0]}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        scale={[2.35, 2.95, 2.2]}
        rotation={[0.18, -0.28, 0.12]}
      >
        <meshStandardMaterial
          color="#cf0606"
          roughness={0.9}
          metalness={0.02}
          flatShading
        />
      </mesh>
    </group>
  )
}