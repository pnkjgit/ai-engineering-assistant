export type ComponentKind =
  | 'ceiling-light'
  | 'ventilation-fan'
  | 'window'
  | 'curtain'
  | 'air-supply'
  | 'air-return'
  | 'smoke-detector'

export type FinishId =
  | 'warm-white'
  | 'sandstone'
  | 'graphite'
  | 'terracotta'
  | 'sage'

export type PaletteItem =
  | { type: 'component'; kind: ComponentKind }
  | { type: 'finish'; finishId: FinishId }

export type PlacementPosition = [number, number, number]

export type PlacedComponent = {
  id: string
  kind: ComponentKind
  position: PlacementPosition
  rotationY?: number
}

type ModelPointRequest = {
  requestId: number
  clientX: number
  clientY: number
}

export type PlacementRequest =
  | (ModelPointRequest & { action: 'place'; item: PaletteItem })
  | (ModelPointRequest & { action: 'move'; componentId: string })

export type PlacementResult =
  | {
      action: 'place'
      requestId: number
      item: PaletteItem
      position: PlacementPosition | null
    }
  | {
      action: 'move'
      requestId: number
      componentId: string
      position: PlacementPosition | null
    }
