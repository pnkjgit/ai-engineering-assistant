import { Canvas } from '@react-three/fiber'
import { Grid, OrbitControls } from '@react-three/drei'

function BuildingModel() {
  return (
    <>
      <ambientLight intensity={2.3} />
      <directionalLight position={[6, 10, 7]} intensity={2.1} castShadow />
      <directionalLight position={[-5, 6, -4]} intensity={0.65} color="#b4d7dd" />

      <group>
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <boxGeometry args={[8.4, 0.18, 6.4]} />
          <meshStandardMaterial color="#cbd4d7" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[8, 0.08, 6]} />
          <meshStandardMaterial color="#f4f6f4" roughness={0.84} />
        </mesh>

        {[-3.72, 3.72].map((x) =>
          [-2.72, 2.72].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 1.53, z]} castShadow>
              <boxGeometry args={[0.2, 2.8, 0.2]} />
              <meshStandardMaterial color="#9daeb2" metalness={0.3} roughness={0.48} />
            </mesh>
          )),
        )}

        <mesh position={[-3.9, 1.42, 0]} castShadow>
          <boxGeometry args={[0.16, 2.65, 5.55]} />
          <meshStandardMaterial color="#e3e9e7" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.68, -2.94]} castShadow>
          <boxGeometry args={[7.55, 1.18, 0.14]} />
          <meshStandardMaterial color="#e3e9e7" roughness={0.88} />
        </mesh>
        <mesh position={[-2.15, 2.18, -2.94]} castShadow>
          <boxGeometry args={[3.25, 1.18, 0.14]} />
          <meshStandardMaterial color="#e3e9e7" roughness={0.88} />
        </mesh>
        <mesh position={[2.15, 2.18, -2.94]} castShadow>
          <boxGeometry args={[3.25, 1.18, 0.14]} />
          <meshStandardMaterial color="#e3e9e7" roughness={0.88} />
        </mesh>
        <mesh position={[0, 1.72, -2.92]} castShadow>
          <boxGeometry args={[3.15, 1.08, 0.07]} />
          <meshStandardMaterial
            color="#9dcbd0"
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

      </group>

      <Grid
        position={[0, -0.12, 0]}
        args={[24, 24]}
        cellSize={1}
        cellThickness={0.45}
        cellColor="#cbd6d7"
        sectionSize={4}
        sectionThickness={0.7}
        sectionColor="#b5c5c6"
        fadeDistance={24}
        fadeStrength={1.2}
        infiniteGrid
      />
      <OrbitControls
        makeDefault
        target={[0, 1, 0]}
        minDistance={7}
        maxDistance={20}
        enableDamping
      />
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
      <color attach="background" args={['#edf2f1']} />
      <BuildingModel />
    </Canvas>
  )
}
