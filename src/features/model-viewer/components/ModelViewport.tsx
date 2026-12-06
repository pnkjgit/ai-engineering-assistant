import { lazy, Suspense } from 'react'
import './ModelViewport.css'

const BuildingScene = lazy(() => import('./BuildingScene'))

export default function ModelViewport() {
  return (
    <section className="model-viewport" aria-labelledby="model-viewport-title">
      <header className="model-viewport-header">
        <div>
          <h2 id="model-viewport-title">3D model preview</h2>
          <p>Sample building model · Orbit and zoom enabled</p>
        </div>
        <span className="viewer-status"><span /> INTERACTIVE VIEWER</span>
      </header>

      <div className="model-canvas">
        <Suspense fallback={<div className="model-loading">Loading 3D preview…</div>}>
          <BuildingScene />
        </Suspense>
        <div className="viewer-instructions">
          <span className="instruction-dot" />
          Drag to orbit <span className="instruction-separator">·</span> Scroll to zoom
        </div>
      </div>
      <footer className="model-viewport-footer">
        <span>Illustrative preview only</span>
        <span>Model editing is not connected yet</span>
      </footer>
    </section>
  )
}
