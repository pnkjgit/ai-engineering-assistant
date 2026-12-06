import { Canvas } from '@react-three/fiber'
import { Grid, OrbitControls } from '@react-three/drei'

function BuildingModel() {
  return (
    <>
      <ambientLight intensity={1.6} />
      <directionalLight position={[6, 10, 7]} intensity={2.2} castShadow />
      <directionalLight position={[-5, 6, -4]} intensity={0.8} color="#9bd9e8" />

      <group>
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <boxGeometry args={[8.4, 0.18, 6.4]} />
          <meshStandardMaterial color="#cbd5da" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[8, 0.08, 6]} />
          <meshStandardMaterial color="#e5e9e9" roughness={0.8} />
        </mesh>

        {[-3.72, 3.72].map((x) =>
          [-2.72, 2.72].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 1.53, z]} castShadow>
              <boxGeometry args={[0.2, 2.8, 0.2]} />
              <meshStandardMaterial color="#b4c3c6" metalness={0.45} roughness={0.42} />
            </mesh>
          )),
        )}

        <mesh position={[-3.9, 1.42, 0]} castShadow>
          <boxGeometry args={[0.16, 2.65, 5.55]} />
          <meshStandardMaterial color="#dce4e4" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.68, -2.94]} castShadow>
          <boxGeometry args={[7.55, 1.18, 0.14]} />
          <meshStandardMaterial color="#dce4e4" roughness={0.85} />
        </mesh>
        <mesh position={[-2.15, 2.18, -2.94]} castShadow>
          <boxGeometry args={[3.25, 1.18, 0.14]} />
          <meshStandardMaterial color="#dce4e4" roughness={0.85} />
        </mesh>
        <mesh position={[2.15, 2.18, -2.94]} castShadow>
          <boxGeometry args={[3.25, 1.18, 0.14]} />
          <meshStandardMaterial color="#dce4e4" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.72, -2.92]} castShadow>
          <boxGeometry args={[3.15, 1.08, 0.07]} />
          <meshStandardMaterial
            color="#8fc8d0"
            transparent
            opacity={0.46}
            metalness={0.22}
            roughness={0.2}
          />
        </mesh>

        {[-2.4, 0, 2.4].map((x) => (
          <mesh key={x} position={[x, 3, 0]} castShadow>
            <boxGeometry args={[0.12, 0.16, 5.95]} />
            <meshStandardMaterial color="#78949a" metalness={0.55} roughness={0.4} />
          </mesh>
        ))}
        {[-2.7, -0.9, 0.9, 2.7].map((z) => (
          <mesh key={z} position={[0, 3.08, z]} castShadow>
            <boxGeometry args={[7.8, 0.12, 0.12]} />
            <meshStandardMaterial color="#78949a" metalness={0.55} roughness={0.4} />
          </mesh>
        ))}

        <mesh position={[-2.4, 2.89, -0.5]}>
          <boxGeometry args={[0.82, 0.08, 0.42]} />
          <meshStandardMaterial color="#fff4c2" emissive="#efca70" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, 2.89, -0.5]}>
          <boxGeometry args={[0.82, 0.08, 0.42]} />
          <meshStandardMaterial color="#fff4c2" emissive="#efca70" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[2.4, 2.89, -0.5]}>
          <boxGeometry args={[0.82, 0.08, 0.42]} />
          <meshStandardMaterial color="#fff4c2" emissive="#efca70" emissiveIntensity={0.6} />
        </mesh>

        <mesh position={[0.1, 2.7, 1.25]}>
          <boxGeometry args={[6.9, 0.1, 0.1]} />
          <meshStandardMaterial color="#70a9b5" metalness={0.62} roughness={0.28} />
        </mesh>
        <mesh position={[3.45, 2.55, 1.25]}>
          <boxGeometry args={[0.1, 0.4, 0.1]} />
          <meshStandardMaterial color="#70a9b5" metalness={0.62} roughness={0.28} />
        </mesh>

        <mesh position={[2.7, 1.45, 1.4]} castShadow>
          <boxGeometry args={[0.42, 0.24, 0.42]} />
          <meshStandardMaterial color="#e9a16d" roughness={0.48} />
        </mesh>
        <mesh position={[2.7, 1.62, 1.4]}>
          <boxGeometry args={[0.2, 0.12, 0.2]} />
          <meshStandardMaterial color="#fff1df" emissive="#ffd6a8" emissiveIntensity={0.38} />
        </mesh>
      </group>

      <Grid
        position={[0, -0.12, 0]}
        args={[24, 24]}
        cellSize={1}
        cellThickness={0.55}
        cellColor="#516878"
        sectionSize={4}
        sectionThickness={0.9}
        sectionColor="#678091"
        fadeDistance={24}
        fadeStrength={1.2}
        infiniteGrid
      />
      <OrbitControls makeDefault target={[0, 1, 0]} minDistance={7} maxDistance={20} />
    </>
  )
}

export default function BuildingScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [10, 9, 11], fov: 36 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#101a23']} />
      <BuildingModel />
    </Canvas>
  )
}
