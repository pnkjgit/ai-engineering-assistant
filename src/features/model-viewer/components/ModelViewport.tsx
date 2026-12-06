import { lazy, Suspense, useState } from 'react'
import type { FinishId, PaletteItem, PlacementRequest, PlacementResult, PlacedComponent } from '../../component-placement/types'
import './ModelViewport.css'

const BuildingScene = lazy(() => import('./BuildingScene'))

type ModelViewportProps = {
  placedComponents: PlacedComponent[]
  finishId: FinishId
  selectedItem: PaletteItem | null
  isPalettePointerActive: boolean
  dropRequest: PlacementRequest | null
  placementMessage: string
  selectedComponentId: string | null
  canUndo: boolean
  canRedo: boolean
  canReset: boolean
  onDropRequest: (item: PaletteItem, clientX: number, clientY: number) => void
  onMoveRequest: (componentId: string, clientX: number, clientY: number) => void
  onComponentSelect: (componentId: string) => void
  onPlacementResolved: (result: PlacementResult) => void
  onUndo: () => void
  onRedo: () => void
  onReset: () => void
}

export default function ModelViewport({
  placedComponents,
  finishId,
  selectedItem,
  isPalettePointerActive,
  dropRequest,
  placementMessage,
  selectedComponentId,
  canUndo,
  canRedo,
  canReset,
  onDropRequest,
  onMoveRequest,
  onComponentSelect,
  onPlacementResolved,
  onUndo,
  onRedo,
  onReset,
}: ModelViewportProps) {
  const [isDragOver, setIsDragOver] = useState(false)

  function handleFloorClick(clientX: number, clientY: number) {
    if (selectedItem) {
      onDropRequest(selectedItem, clientX, clientY)
    } else if (selectedComponentId) {
      onMoveRequest(selectedComponentId, clientX, clientY)
    }
  }

  return (
    <section className="model-viewport" aria-labelledby="model-viewport-title">
      <header className="model-viewport-header">
        <div>
          <h2 id="model-viewport-title">Building model</h2>
          <p>
            {selectedComponentId
              ? 'Click a floor point to move the selected component.'
              : 'Click a placed component, then a floor point to move it. Drag or select a tool to add items.'}
          </p>
        </div>
        <div className="model-viewport-actions">
          <button type="button" onClick={onUndo} disabled={!canUndo} aria-label="Undo">
            Undo
          </button>
          <button type="button" onClick={onRedo} disabled={!canRedo} aria-label="Redo">
            Redo
          </button>
          <button
            type="button"
            className="model-reset-button"
            onClick={onReset}
            disabled={!canReset}
            aria-label="Reset model"
          >
            Reset
          </button>
          <span className="viewer-status"><span /> EDITING PREVIEW</span>
        </div>
      </header>

      <div
        className={`model-canvas ${selectedItem ? 'model-canvas-placement-ready' : ''} ${selectedComponentId ? 'model-canvas-move-ready' : ''} ${isDragOver ? 'model-canvas-drag-over' : ''}`}
        onPointerEnter={() => {
          if (isPalettePointerActive) {
            setIsDragOver(true)
          }
        }}
        onPointerLeave={() => setIsDragOver(false)}
        onPointerMove={() => {
          if (isPalettePointerActive) {
            setIsDragOver(true)
          }
        }}
        onPointerUp={() => setIsDragOver(false)}
      >
        <Suspense fallback={<div className="model-loading">Loading 3D preview…</div>}>
          <BuildingScene
            dropRequest={dropRequest}
            finishId={finishId}
            selectedComponentId={selectedComponentId}
            onComponentSelect={onComponentSelect}
            onModelPointClick={handleFloorClick}
            onPlacementResolved={onPlacementResolved}
            placedComponents={placedComponents}
          />
        </Suspense>
        {isDragOver && isPalettePointerActive && (
          <div className="drop-overlay">Release to place on the model</div>
        )}
        <div className="viewer-instructions">
          {selectedComponentId
            ? 'Click a floor point to move · Click it again to cancel'
            : 'Drag to orbit · Scroll to zoom'}
        </div>
      </div>
      <footer className="model-viewport-footer">
        <span>{placedComponents.length} placed components</span>
        <span role="status" aria-live="polite">
          {placementMessage ||
            (isPalettePointerActive
              ? 'Release to place on the model'
              : 'Drag a palette item, or select it and click the model')}
        </span>
      </footer>
    </section>
  )
}
