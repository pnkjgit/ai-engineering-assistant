import { useCallback, useReducer, useRef, useState } from 'react'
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

type WorkspaceSnapshot = {
  placedComponents: PlacedComponent[]
  finishId: FinishId
}

type WorkspaceHistory = {
  past: WorkspaceSnapshot[]
  present: WorkspaceSnapshot
  future: WorkspaceSnapshot[]
}

type WorkspaceHistoryAction =
  | { type: 'commit'; snapshot: WorkspaceSnapshot }
  | { type: 'undo' }
  | { type: 'redo' }

const initialWorkspaceHistory: WorkspaceHistory = {
  past: [],
  present: { placedComponents: [], finishId: DEFAULT_FINISH_ID },
  future: [],
}

function workspaceHistoryReducer(
  history: WorkspaceHistory,
  action: WorkspaceHistoryAction,
): WorkspaceHistory {
  if (action.type === 'commit') {
    return {
      past: [...history.past, history.present],
      present: action.snapshot,
      future: [],
    }
  }

  if (action.type === 'undo') {
    const previous = history.past[history.past.length - 1]
    if (!previous) {
      return history
    }

    return {
      past: history.past.slice(0, -1),
      present: previous,
      future: [history.present, ...history.future],
    }
  }

  const next = history.future[0]
  if (!next) {
    return history
  }

  return {
    past: [...history.past, history.present],
    present: next,
    future: history.future.slice(1),
  }
}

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

function getComponentAnchor(
  position: PlacementPosition,
  kind: PlacedComponent['kind'],
): { position: PlacementPosition; rotationY: number } {
  if (kind !== 'window' && kind !== 'curtain') {
    return { position, rotationY: 0 }
  }

  const [x, , z] = position
  const placeOnLeftWall = Math.abs(x + 3.8) < Math.abs(z + 2.8)

  if (placeOnLeftWall) {
    return {
      position: [-3.82, 1.45, Math.max(-2.3, Math.min(2.3, z))],
      rotationY: Math.PI / 2,
    }
  }

  return {
    position: [Math.max(-3.1, Math.min(3.1, x)), 1.45, -2.87],
    rotationY: 0,
  }
}

export default function EngineeringWorkspacePage() {
  const [history, dispatchHistory] = useReducer(
    workspaceHistoryReducer,
    initialWorkspaceHistory,
  )
  const { placedComponents, finishId } = history.present
  const [selectedItem, setSelectedItem] = useState<PaletteItem | null>(null)
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null)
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
      action: 'place',
      requestId: requestId.current,
      item,
      clientX,
      clientY,
    })
    setSelectedItem(null)
    setSelectedComponentId(null)
    setPlacementMessage('')
  }, [])

  const requestMove = useCallback((componentId: string, clientX: number, clientY: number) => {
    palettePointer.current = null
    setIsPalettePointerActive(false)
    requestId.current += 1
    setDropRequest({
      action: 'move',
      requestId: requestId.current,
      componentId,
      clientX,
      clientY,
    })
    setPlacementMessage('')
  }, [])

  const handlePlacementResolved = useCallback((result: PlacementResult) => {
    setDropRequest((current) =>
      current?.requestId === result.requestId ? null : current,
    )

    if (result.action === 'move') {
      if (!result.position) {
        setPlacementMessage('Choose a point inside the building footprint to move this component.')
        return
      }

      const component = placedComponents.find((entry) => entry.id === result.componentId)
      if (!component) {
        setSelectedComponentId(null)
        setPlacementMessage('This component is no longer in the model.')
        return
      }

      const anchor = getComponentAnchor(result.position, component.kind)
      const otherComponents = placedComponents.filter(
        (entry) => entry.id !== component.id,
      )
      const position = findAvailablePosition(
        anchor.position,
        component.kind,
        anchor.rotationY,
        otherComponents,
      )
      const wasMoved =
        Math.hypot(
          position[0] - component.position[0],
          position[2] - component.position[2],
        ) > 0.01

      setSelectedComponentId(null)
      if (!wasMoved) {
        setPlacementMessage('Component is already at that position.')
        return
      }

      dispatchHistory({
        type: 'commit',
        snapshot: {
          ...history.present,
          placedComponents: placedComponents.map((entry) =>
            entry.id === component.id
              ? { ...entry, position, rotationY: anchor.rotationY }
              : entry,
          ),
        },
      })
      setPlacementMessage('Component moved to the new position.')
      return
    }

    setSelectedItem(null)
    if (!result.position) {
      setPlacementMessage('Drop inside the building footprint to place this item.')
      return
    }

    if (result.item.type === 'finish') {
      const appliedFinishId = result.item.finishId
      const finish = FINISHES.find((entry) => entry.id === appliedFinishId)
      if (appliedFinishId !== finishId) {
        dispatchHistory({
          type: 'commit',
          snapshot: { ...history.present, finishId: appliedFinishId },
        })
      }
      setPlacementMessage(`${finish?.label ?? 'Surface finish'} applied to the floor.`)
      return
    }

    const componentKind = result.item.kind
    const anchor = getComponentAnchor(result.position, componentKind)
    const position = findAvailablePosition(
      anchor.position,
      componentKind,
      anchor.rotationY,
      placedComponents,
    )

    componentId.current += 1
    dispatchHistory({
      type: 'commit',
      snapshot: {
        ...history.present,
        placedComponents: [
          ...placedComponents,
          {
            id: `placed-component-${componentId.current}`,
            kind: componentKind,
            position,
            rotationY: anchor.rotationY,
          },
        ],
      },
    })
    const component = COMPONENTS.find((entry) => entry.kind === componentKind)
    const wasMoved =
      Math.hypot(
        position[0] - anchor.position[0],
        position[2] - anchor.position[2],
      ) > 0.01
    setPlacementMessage(
      wasMoved
        ? `${component?.label ?? 'Component'} placed nearby to avoid overlap.`
        : `${component?.label ?? 'Component'} added to the model.`,
    )
  }, [finishId, history.present, placedComponents])

  const handlePaletteSelection = useCallback((item: PaletteItem) => {
    setSelectedItem(item)
    setSelectedComponentId(null)
    setPlacementMessage(
      `${getPaletteItemLabel(item)} selected. Drag it onto the model or click a placement point.`,
    )
  }, [])

  const handleComponentSelect = useCallback((componentId: string) => {
    if (selectedComponentId === componentId) {
      setSelectedComponentId(null)
      setPlacementMessage('Move cancelled.')
      return
    }

    const component = placedComponents.find((entry) => entry.id === componentId)
    const label = COMPONENTS.find((entry) => entry.kind === component?.kind)?.label
    setSelectedItem(null)
    setSelectedComponentId(componentId)
    setPlacementMessage(`${label ?? 'Component'} selected. Click a floor point to move it.`)
  }, [placedComponents, selectedComponentId])

  const handleUndo = useCallback(() => {
    if (history.past.length === 0) {
      return
    }
    dispatchHistory({ type: 'undo' })
    setSelectedComponentId(null)
    setPlacementMessage('Undid the last change.')
  }, [history.past.length])

  const handleRedo = useCallback(() => {
    if (history.future.length === 0) {
      return
    }
    dispatchHistory({ type: 'redo' })
    setSelectedComponentId(null)
    setPlacementMessage('Redid the last change.')
  }, [history.future.length])

  const handleReset = useCallback(() => {
    if (placedComponents.length === 0 && finishId === DEFAULT_FINISH_ID) {
      return
    }

    palettePointer.current = null
    setIsPalettePointerActive(false)
    dispatchHistory({
      type: 'commit',
      snapshot: { placedComponents: [], finishId: DEFAULT_FINISH_ID },
    })
    setDropRequest(null)
    setSelectedItem(null)
    setSelectedComponentId(null)
    setPlacementMessage('Model reset. Undo to restore your previous work.')
  }, [finishId, placedComponents.length])

  const handlePalettePointerStart = useCallback(
    (item: PaletteItem, clientX: number, clientY: number) => {
      palettePointer.current = { item, clientX, clientY, didMove: false }
      setIsPalettePointerActive(false)
      setSelectedComponentId(null)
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
            canUndo={history.past.length > 0}
            canRedo={history.future.length > 0}
            canReset={placedComponents.length > 0 || finishId !== DEFAULT_FINISH_ID}
            dropRequest={dropRequest}
            finishId={finishId}
            isPalettePointerActive={isPalettePointerActive}
            onDropRequest={requestPlacement}
            onMoveRequest={requestMove}
            onComponentSelect={handleComponentSelect}
            onPlacementResolved={handlePlacementResolved}
            onReset={handleReset}
            onRedo={handleRedo}
            onUndo={handleUndo}
            placementMessage={placementMessage}
            placedComponents={placedComponents}
            selectedComponentId={selectedComponentId}
            selectedItem={selectedItem}
          />
        </div>
      </main>
    </WorkspaceShell>
  )
}
