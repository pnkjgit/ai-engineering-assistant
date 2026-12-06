import { useCallback, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import ComponentPalette from '../features/component-placement/components/ComponentPalette'
import { COMPONENTS, DEFAULT_FINISH_ID, FINISHES, getPaletteItemLabel } from '../features/component-placement/catalog'
import type {
  FinishId,
  PaletteItem,
  PlacementPosition,
  PlacementRequest,
  PlacementResult,
  PlacedComponent,
} from '../features/component-placement/types'
import ModelViewport from '../features/model-viewer/components/ModelViewport'
import WorkspaceProjectHeader from '../features/workspace/components/WorkspaceProjectHeader'
import WorkspaceShell from '../features/workspace/components/WorkspaceShell'
import './EngineeringWorkspacePage.css'

const COMPONENT_PLACEMENT_OFFSETS: readonly [number, number][] = [
  [0, 0],
  [0.72, 0],
  [-0.72, 0],
  [0, 0.72],
  [0, -0.72],
  [0.72, 0.72],
  [-0.72, 0.72],
  [0.72, -0.72],
  [-0.72, -0.72],
  [1.44, 0],
  [-1.44, 0],
  [0, 1.44],
  [0, -1.44],
]

function findAvailablePosition(
  position: PlacementPosition,
  kind: PlacedComponent['kind'],
  rotationY: number,
  placedComponents: PlacedComponent[],
): PlacementPosition {
  const isWallMounted = kind === 'window' || kind === 'curtain'
  const offsets = isWallMounted
    ? [0, 1.15, -1.15, 2.3, -2.3].map((offset) =>
        rotationY === 0 ? [offset, 0] as const : [0, offset] as const,
      )
    : COMPONENT_PLACEMENT_OFFSETS
  const minimumSpacing = isWallMounted ? 1.05 : 0.58

  for (const [offsetX, offsetZ] of offsets) {
    const candidate: PlacementPosition = isWallMounted
      ? rotationY === 0
        ? [Math.max(-3, Math.min(3, position[0] + offsetX)), position[1], position[2]]
        : [position[0], position[1], Math.max(-2.2, Math.min(2.2, position[2] + offsetZ))]
      : [
          Math.max(-3.4, Math.min(3.4, position[0] + offsetX)),
          position[1],
          Math.max(-2.4, Math.min(2.4, position[2] + offsetZ)),
        ]
    const overlaps = placedComponents.some(
      (component) =>
        Math.hypot(
          component.position[0] - candidate[0],
          component.position[2] - candidate[2],
        ) < minimumSpacing,
    )

    if (!overlaps) {
      return candidate
    }
  }

  return position
}

export default function EngineeringWorkspacePage() {
  const [placedComponents, setPlacedComponents] = useState<PlacedComponent[]>([])
  const [finishId, setFinishId] = useState<FinishId>(DEFAULT_FINISH_ID)
  const [selectedItem, setSelectedItem] = useState<PaletteItem | null>(null)
  const [dropRequest, setDropRequest] = useState<PlacementRequest | null>(null)
  const [placementMessage, setPlacementMessage] = useState('')
  const [isPalettePointerActive, setIsPalettePointerActive] = useState(false)
  const requestId = useRef(0)
  const componentId = useRef(0)
  const palettePointer = useRef<{
    item: PaletteItem
    clientX: number
    clientY: number
    didMove: boolean
  } | null>(null)

  const requestPlacement = useCallback((item: PaletteItem, clientX: number, clientY: number) => {
    palettePointer.current = null
    setIsPalettePointerActive(false)
    requestId.current += 1
    setDropRequest({
      requestId: requestId.current,
      item,
      clientX,
      clientY,
    })
    setSelectedItem(null)
    setPlacementMessage('')
  }, [])

  const handlePlacementResolved = useCallback((result: PlacementResult) => {
    setDropRequest((current) =>
      current?.requestId === result.requestId ? null : current,
    )
    setSelectedItem(null)

    if (!result.position) {
      setPlacementMessage('Drop inside the building footprint to place this item.')
      return
    }

    const item = result.item
    if (item.type === 'finish') {
      const appliedFinishId = item.finishId
      setFinishId(appliedFinishId)
      const finish = FINISHES.find((entry) => entry.id === appliedFinishId)
      setPlacementMessage(`${finish?.label ?? 'Surface finish'} applied to the floor.`)
      return
    }

    const componentKind = item.kind
    let position = result.position
    let rotationY = 0
    if (componentKind === 'window' || componentKind === 'curtain') {
      const [x, , z] = position
      const placeOnLeftWall = Math.abs(x + 3.8) < Math.abs(z + 2.8)

      if (placeOnLeftWall) {
        position = [-3.82, 1.45, Math.max(-2.3, Math.min(2.3, z))]
        rotationY = Math.PI / 2
      } else {
        position = [Math.max(-3.1, Math.min(3.1, x)), 1.45, -2.87]
      }
    }
    const requestedPosition = position
    position = findAvailablePosition(position, componentKind, rotationY, placedComponents)

    componentId.current += 1
    setPlacedComponents((current) => [
      ...current,
      {
        id: `placed-component-${componentId.current}`,
        kind: componentKind,
        position,
        rotationY,
      },
    ])
    const component = COMPONENTS.find((entry) => entry.kind === componentKind)
    const wasMoved =
      Math.hypot(
        position[0] - requestedPosition[0],
        position[2] - requestedPosition[2],
      ) > 0.01
    setPlacementMessage(
      wasMoved
        ? `${component?.label ?? 'Component'} placed nearby to avoid overlap.`
        : `${component?.label ?? 'Component'} added to the model.`,
    )
  }, [placedComponents])

  const handlePaletteSelection = useCallback((item: PaletteItem) => {
    setSelectedItem(item)
    setPlacementMessage(
      `${getPaletteItemLabel(item)} selected. Drag it onto the model or click a placement point.`,
    )
  }, [])

  const handlePalettePointerStart = useCallback(
    (item: PaletteItem, clientX: number, clientY: number) => {
      palettePointer.current = { item, clientX, clientY, didMove: false }
      setIsPalettePointerActive(false)
    },
    [],
  )

  const handleEditorPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const start = palettePointer.current
    if (!start || start.didMove) {
      return
    }

    const distance = Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY)
    if (distance >= 8) {
      start.didMove = true
      setIsPalettePointerActive(true)
    }
  }, [])

  const handleEditorPointerUp = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const start = palettePointer.current
      palettePointer.current = null
      setIsPalettePointerActive(false)

      if (!start?.didMove || !(event.target instanceof HTMLCanvasElement)) {
        return
      }

      requestPlacement(start.item, event.clientX, event.clientY)
    },
    [requestPlacement],
  )

  const handleEditorPointerCancel = useCallback(() => {
    palettePointer.current = null
    setIsPalettePointerActive(false)
  }, [])

  return (
    <WorkspaceShell>
      <main className="workspace-page">
        <WorkspaceProjectHeader />
        <div
          className="workspace-editor-layout"
          onPointerMove={handleEditorPointerMove}
          onPointerUp={handleEditorPointerUp}
          onPointerCancel={handleEditorPointerCancel}
        >
          <ComponentPalette
            onSelectItem={handlePaletteSelection}
            onPointerStart={handlePalettePointerStart}
            placedComponents={placedComponents}
            selectedItem={selectedItem}
          />
          <ModelViewport
            dropRequest={dropRequest}
            finishId={finishId}
            isPalettePointerActive={isPalettePointerActive}
            onDropRequest={requestPlacement}
            onPlacementResolved={handlePlacementResolved}
            placementMessage={placementMessage}
            placedComponents={placedComponents}
            selectedItem={selectedItem}
          />
        </div>
      </main>
    </WorkspaceShell>
  )
}
