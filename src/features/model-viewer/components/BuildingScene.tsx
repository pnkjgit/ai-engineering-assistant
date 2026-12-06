import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { Grid, OrbitControls } from '@react-three/drei'
import { Plane, Raycaster, Vector2, Vector3 } from 'three'
import { FINISHES } from '../../component-placement/catalog'
import type {
  FinishId,
  PlacementPosition,
  PlacementRequest,
  PlacementResult,
  PlacedComponent,
} from '../../component-placement/types'

const FLOOR_HEIGHT = 0.12
const FLOOR_X_BOUNDS = 3.8
const FLOOR_Z_BOUNDS = 2.8

type BuildingSceneProps = {
  dropRequest: PlacementRequest | null
  finishId: FinishId
  onPlacementResolved: (result: PlacementResult) => void
  selectedComponentId: string | null
  onComponentSelect: (componentId: string) => void
  onModelPointClick: (clientX: number, clientY: number) => void
  placedComponents: PlacedComponent[]
}

type PlacementResolverProps = Pick<
  BuildingSceneProps,
  'dropRequest' | 'onPlacementResolved'
>

function PlacementResolver({ dropRequest, onPlacementResolved }: PlacementResolverProps) {
  const { camera, gl } = useThree()

  useEffect(() => {
    if (!dropRequest) {
      return
    }

    const bounds = gl.domElement.getBoundingClientRect()
    const pointer = new Vector2(
      ((dropRequest.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((dropRequest.clientY - bounds.top) / bounds.height) * 2 + 1,
    )
    const raycaster = new Raycaster()
    raycaster.setFromCamera(pointer, camera)

    const intersection = raycaster.ray.intersectPlane(
      new Plane(new Vector3(0, 1, 0), -FLOOR_HEIGHT),
      new Vector3(),
    )

    let position: PlacementPosition | null = null
    if (
      intersection &&
      Math.abs(intersection.x) <= FLOOR_X_BOUNDS &&
      Math.abs(intersection.z) <= FLOOR_Z_BOUNDS
    ) {
      position = [intersection.x, FLOOR_HEIGHT, intersection.z]
    }

    if (dropRequest.action === 'place') {
      onPlacementResolved({
        action: 'place',
        requestId: dropRequest.requestId,
        item: dropRequest.item,
        position,
      })
    } else {
      onPlacementResolved({
        action: 'move',
        requestId: dropRequest.requestId,
        componentId: dropRequest.componentId,
        position,
      })
    }
  }, [camera, dropRequest, gl, onPlacementResolved])

  return null
}

function BuildingModel({
  finishId,
  placedComponents,
  selectedComponentId,
  onComponentSelect,
  onModelPointClick,
}: Pick<
  BuildingSceneProps,
  | 'finishId'
  | 'placedComponents'
  | 'selectedComponentId'
  | 'onComponentSelect'
  | 'onModelPointClick'
>) {
  const finishColor = FINISHES.find((finish) => finish.id === finishId)?.color ?? '#e9e4d8'

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[6, 10, 7]} intensity={1.6} castShadow />
      <directionalLight position={[-5, 6, -4]} intensity={0.65} color="#b4d7dd" />

      <group>
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <boxGeometry args={[8.4, 0.18, 6.4]} />
          <meshStandardMaterial color="#cbd4d7" roughness={0.82} />
        </mesh>
        <mesh
          position={[0, 0.08, 0]}
          receiveShadow
          onClick={(event) => {
            event.stopPropagation()
            onModelPointClick(event.nativeEvent.clientX, event.nativeEvent.clientY)
          }}
        >
          <boxGeometry args={[8, 0.08, 6]} />
          <meshStandardMaterial color={finishColor} roughness={0.84} />
        </mesh>

        {[-3.72, 3.72].map((x) =>
          [-2.72, 2.72].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 1.66, z]} castShadow>
              <boxGeometry args={[0.2, 3.08, 0.2]} />
              <meshStandardMaterial color="#9daeb2" metalness={0.3} roughness={0.48} />
            </mesh>
          )),
        )}
        <mesh position={[-3.9, 1.66, 0]} castShadow>
          <boxGeometry args={[0.16, 3.08, 5.55]} />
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
          <mesh key={x} position={[x, 3.3, 0]} castShadow>
            <boxGeometry args={[0.12, 0.16, 5.95]} />
            <meshStandardMaterial color="#78949a" metalness={0.55} roughness={0.4} />
          </mesh>
        ))}
        {[-2.7, -0.9, 0.9, 2.7].map((z) => (
          <mesh key={z} position={[0, 3.38, z]} castShadow>
            <boxGeometry args={[7.8, 0.12, 0.12]} />
            <meshStandardMaterial color="#78949a" metalness={0.55} roughness={0.4} />
          </mesh>
        ))}

        {placedComponents.map((component) => (
          <PlacedModelComponent
            component={component}
            isSelected={component.id === selectedComponentId}
            key={component.id}
            onSelect={onComponentSelect}
          />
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

function PlacedModelComponent({
  component,
  isSelected,
  onSelect,
}: {
  component: PlacedComponent
  isSelected: boolean
  onSelect: (componentId: string) => void
}) {
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onSelect(component.id)
  }

  const [x, , z] = component.position
  const isWallMounted = component.kind === 'window' || component.kind === 'curtain'
  const selectionBounds: [number, number, number] = isWallMounted
    ? [1.35, 1.25, 0.18]
    : component.kind === 'ceiling-light'
      ? [0.92, 0.24, 0.58]
      : component.kind === 'ventilation-fan'
        ? [1.12, 0.2, 1.12]
        : component.kind === 'smoke-detector'
          ? [0.48, 0.18, 0.48]
          : [0.76, 0.2, 0.76]
  const selectionHeight = isWallMounted
    ? 1.44
    : component.kind === 'ceiling-light' || component.kind === 'smoke-detector'
      ? 2.68
      : 2.66

  return (
    <group onClick={handleClick}>
      <PlacedComponentGeometry component={component} />
      {isSelected && (
        <mesh
          position={[x, selectionHeight, z]}
          rotation={[0, component.rotationY ?? 0, 0]}
        >
          <boxGeometry args={selectionBounds} />
          <meshBasicMaterial
            color="#f0a52f"
            depthTest={false}
            transparent
            opacity={0.9}
            wireframe
          />
        </mesh>
      )}
    </group>
  )
}

function PlacedComponentGeometry({ component }: { component: PlacedComponent }) {
  const [x, , z] = component.position

  switch (component.kind) {
    case 'ceiling-light':
      return (
        <group position={[x, 2.68, z]}>
          <mesh castShadow>
            <boxGeometry args={[0.76, 0.1, 0.42]} />
            <meshStandardMaterial color="#fff1b7" emissive="#ffd86e" emissiveIntensity={0.85} />
          </mesh>
        </group>
      )
    case 'ventilation-fan':
      return (
        <group position={[x, 2.66, z]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.16, 0.11, 16]} />
            <meshStandardMaterial
              color="#15535b"
              emissive="#0b3439"
              emissiveIntensity={0.2}
              metalness={0.2}
              roughness={0.42}
            />
          </mesh>
          {[0, 1, 2, 3].map((blade) => (
            <mesh key={blade} rotation={[0, (blade * Math.PI) / 2, 0]} position={[0, 0.04, 0]}>
              <boxGeometry args={[0.2, 0.055, 0.82]} />
              <meshStandardMaterial
                color="#3b929a"
                emissive="#1a5559"
                emissiveIntensity={0.22}
                metalness={0.1}
                roughness={0.45}
              />
            </mesh>
          ))}
        </group>
      )
    case 'window':
      return (
        <group position={[x, 1.45, z]} rotation={[0, component.rotationY ?? 0, 0]}>
          <mesh>
            <boxGeometry args={[1.18, 1.05, 0.11]} />
            <meshStandardMaterial color="#82999d" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.065]}>
            <boxGeometry args={[1.02, 0.88, 0.025]} />
            <meshStandardMaterial
              color="#a8d1d6"
              transparent
              opacity={0.72}
              roughness={0.2}
            />
          </mesh>
        </group>
      )
    case 'curtain':
      return (
        <group position={[x, 1.43, z]} rotation={[0, component.rotationY ?? 0, 0]}>
          {[-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((fold) => (
            <mesh key={fold} position={[fold, 0, 0]}>
              <boxGeometry args={[0.1, 1.18, 0.05]} />
              <meshStandardMaterial color="#9bb6aa" roughness={0.8} />
            </mesh>
          ))}
        </group>
      )
    case 'air-supply':
    case 'air-return':
      return (
        <group position={[x, 2.66, z]}>
          <mesh>
            <boxGeometry args={[0.56, 0.07, 0.56]} />
            <meshStandardMaterial
              color={component.kind === 'air-supply' ? '#4b9a91' : '#4b6c7d'}
              emissive={component.kind === 'air-supply' ? '#235d56' : '#243e4b'}
              emissiveIntensity={0.2}
              roughness={0.5}
            />
          </mesh>
          {[-0.16, -0.05, 0.06, 0.17].map((line) => (
            <mesh key={line} position={[0, 0.045, line]}>
              <boxGeometry args={[0.42, 0.025, 0.035]} />
              <meshStandardMaterial color="#eff8f5" roughness={0.4} />
            </mesh>
          ))}
        </group>
      )
    case 'smoke-detector':
      return (
        <group position={[x, 2.67, z]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.16, 0.07, 20]} />
            <meshStandardMaterial color="#fffdf5" roughness={0.62} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <sphereGeometry args={[0.025, 10, 8]} />
            <meshStandardMaterial color="#d27563" />
          </mesh>
        </group>
      )
  }
}

export default function BuildingScene({
  dropRequest,
  finishId,
  selectedComponentId,
  onComponentSelect,
  onModelPointClick,
  onPlacementResolved,
  placedComponents,
}: BuildingSceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [10, 9, 11], fov: 36 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#edf2f1']} />
      <BuildingModel
        finishId={finishId}
        onComponentSelect={onComponentSelect}
        onModelPointClick={onModelPointClick}
        placedComponents={placedComponents}
        selectedComponentId={selectedComponentId}
      />
      <PlacementResolver
        dropRequest={dropRequest}
        onPlacementResolved={onPlacementResolved}
      />
    </Canvas>
  )
}
