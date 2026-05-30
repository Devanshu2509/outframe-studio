import { Canvas } from '@react-three/fiber'
import HeroFlower from './HeroFlower'

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 31 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.45} />
      <directionalLight position={[4.2, 3.4, 4]} intensity={1.05} color="#ff5d3d" />
      <directionalLight position={[-2.8, -2.2, 2]} intensity={0.38} color="#7a0505" />
      <pointLight position={[3.4, 1.8, 3]} intensity={0.65} color="#ff2a12" />
      <pointLight position={[1.2, -1.5, 2]} intensity={0.22} color="#520000" />
      <HeroFlower />
    </Canvas>
  )
}