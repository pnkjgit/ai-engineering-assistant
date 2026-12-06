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

export type PlacementRequest = {
  requestId: number
  item: PaletteItem
  clientX: number
  clientY: number
}

export type PlacementResult = {
  requestId: number
  item: PaletteItem
  position: PlacementPosition | null
}
