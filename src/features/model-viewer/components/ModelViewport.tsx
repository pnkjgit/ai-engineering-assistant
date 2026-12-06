import { lazy, Suspense, useState } from 'react'
import type { FinishId, PaletteItem, PlacementRequest, PlacementResult, PlacedComponent } from '../../component-placement/types'
import type { MouseEvent } from 'react'
import './ModelViewport.css'

const BuildingScene = lazy(() => import('./BuildingScene'))

type ModelViewportProps = {
  placedComponents: PlacedComponent[]
  finishId: FinishId
  selectedItem: PaletteItem | null
  isPalettePointerActive: boolean
  dropRequest: PlacementRequest | null
  placementMessage: string
  onDropRequest: (item: PaletteItem, clientX: number, clientY: number) => void
  onPlacementResolved: (result: PlacementResult) => void
}

export default function ModelViewport({
  placedComponents,
  finishId,
  selectedItem,
  isPalettePointerActive,
  dropRequest,
  placementMessage,
  onDropRequest,
  onPlacementResolved,
}: ModelViewportProps) {
  const [isDragOver, setIsDragOver] = useState(false)

  function handleModelClick(event: MouseEvent<HTMLDivElement>) {
    if (!selectedItem || event.target !== event.currentTarget.querySelector('canvas')) {
      return
    }

    onDropRequest(selectedItem, event.clientX, event.clientY)
  }

  return (
    <section className="model-viewport" aria-labelledby="model-viewport-title">
      <header className="model-viewport-header">
        <div>
          <h2 id="model-viewport-title">Building model</h2>
          <p>Drag a component onto the model to place it, or drop a finish on the floor.</p>
        </div>
        <span className="viewer-status"><span /> EDITING PREVIEW</span>
      </header>

      <div
        className={`model-canvas ${selectedItem ? 'model-canvas-placement-ready' : ''} ${isDragOver ? 'model-canvas-drag-over' : ''}`}
        onClick={handleModelClick}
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
            onPlacementResolved={onPlacementResolved}
            placedComponents={placedComponents}
          />
        </Suspense>
        {isDragOver && isPalettePointerActive && (
          <div className="drop-overlay">Release to place on the model</div>
        )}
        <div className="viewer-instructions">Drag to orbit · Scroll to zoom</div>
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
