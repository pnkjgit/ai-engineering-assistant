import type { PointerEvent } from 'react'
import type { PaletteItem, PlacedComponent } from '../types'
import { COMPONENTS, FINISHES } from '../catalog'
import './ComponentPalette.css'

type ComponentPaletteProps = {
  placedComponents: PlacedComponent[]
  selectedItem: PaletteItem | null
  onSelectItem: (item: PaletteItem) => void
  onPointerStart: (item: PaletteItem, clientX: number, clientY: number) => void
}

export default function ComponentPalette({
  placedComponents,
  selectedItem,
  onSelectItem,
  onPointerStart,
}: ComponentPaletteProps) {
  return (
    <aside className="component-palette" aria-label="Model component palette">
      <header className="palette-header">
        <p className="palette-overline">MODEL TOOLS</p>
        <h2>Components</h2>
        <p className="palette-instructions">
          Drag an item onto the model, or select it and click a placement point.
        </p>
      </header>

      <div className="palette-content">
        <section className="palette-section" aria-labelledby="component-section-title">
          <h3 id="component-section-title">Place on model</h3>
          <div className="palette-items">
            {COMPONENTS.map((component) => {
              const item: PaletteItem = { type: 'component', kind: component.kind }
              const selected =
                selectedItem?.type === 'component' && selectedItem.kind === component.kind
              const count = placedComponents.filter(
                (placed) => placed.kind === component.kind,
              ).length

              return (
                <button
                  aria-pressed={selected}
                  className={`palette-item ${selected ? 'palette-item-selected' : ''}`}
                  key={component.kind}
                  onClick={() => onSelectItem(item)}
                  onPointerDown={(event: PointerEvent<HTMLButtonElement>) =>
                    onPointerStart(item, event.clientX, event.clientY)
                  }
                  type="button"
                >
                  <span className="component-marker">{component.marker}</span>
                  <span className="palette-item-copy">
                    <span className="palette-item-name">{component.label}</span>
                    <span className="palette-item-group">{component.group}</span>
                  </span>
                  {count > 0 && <span className="component-count">{count}</span>}
                </button>
              )
            })}
          </div>
        </section>

        <section className="palette-section finish-section" aria-labelledby="finish-section-title">
          <h3 id="finish-section-title">Surface finishes</h3>
          <p className="finish-instructions">Drop a finish on the floor to preview its color.</p>
          <div className="finish-items">
            {FINISHES.map((finish) => {
              const item: PaletteItem = { type: 'finish', finishId: finish.id }
              const selected =
                selectedItem?.type === 'finish' && selectedItem.finishId === finish.id

              return (
                <button
                  aria-label={`${finish.label} surface finish`}
                  aria-pressed={selected}
                  className={`finish-item ${selected ? 'finish-item-selected' : ''}`}
                  key={finish.id}
                  onClick={() => onSelectItem(item)}
                  onPointerDown={(event: PointerEvent<HTMLButtonElement>) =>
                    onPointerStart(item, event.clientX, event.clientY)
                  }
                  type="button"
                >
                  <span className="finish-swatch" style={{ backgroundColor: finish.color }} />
                  <span>{finish.label}</span>
                </button>
              )
            })}
          </div>
        </section>
      </div>
    </aside>
  )
}
