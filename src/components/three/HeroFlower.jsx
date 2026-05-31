import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function HeroFlower() {
  const groupRef = useRef()
  const meshRef = useRef()
  const target = useRef({ x: 0, y: 0 })
  const temp = useMemo(() => new THREE.Vector3(), [])

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.45, 6)
    const position = geo.attributes.position
    const original = new Float32Array(position.array)
    geo.userData.original = original
    position.setUsage(THREE.DynamicDrawUsage)
    return geo
  }, [])

  useEffect(() => {
    geometry.computeVertexNormals()
    geometry.center()
  }, [geometry])

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return

    const t = state.clock.elapsedTime
    const position = geometry.attributes.position
    const original = geometry.userData.original

    for (let i = 0; i < position.count; i++) {
      const ix = i * 3
      const x = original[ix]
      const y = original[ix + 1]
      const z = original[ix + 2]

      temp.set(x, y, z)
      const normal = temp.clone().normalize()

      const waveA = Math.sin(normal.y * 6.0 + t * 1.6) * 0.12
      const waveB = Math.cos(normal.x * 7.5 - t * 1.1) * 0.08
      const waveC = Math.sin(normal.z * 8.5 + t * 1.9) * 0.06
      const angular = Math.sin(Math.atan2(normal.z, normal.x) * 7.0 - t * 1.4) * 0.08
      const bloom = Math.pow(Math.max(0, normal.y + 0.2), 1.6) * 0.08

      const radius = 1 + waveA + waveB + waveC + angular + bloom

      temp.copy(normal).multiplyScalar(radius)
      position.setXYZ(i, temp.x, temp.y, temp.z)
    }

    position.needsUpdate = true
    geometry.computeVertexNormals()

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
          roughness={0.88}
          metalness={0.02}
          flatShading
        />
      </mesh>
    </group>
  )
}