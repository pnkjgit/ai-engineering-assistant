import type { ComponentKind, FinishId, PaletteItem } from './types'

export const COMPONENTS: ReadonlyArray<{
  kind: ComponentKind
  label: string
  group: string
  marker: string
}> = [
  { kind: 'ceiling-light', label: 'Ceiling light', group: 'Lighting', marker: 'LT' },
  { kind: 'smoke-detector', label: 'Smoke detector', group: 'Safety', marker: 'SD' },
  { kind: 'ventilation-fan', label: 'Ventilation fan', group: 'Air systems', marker: 'FN' },
  { kind: 'air-supply', label: 'Supply air', group: 'Air systems', marker: 'SA' },
  { kind: 'air-return', label: 'Return air', group: 'Air systems', marker: 'RA' },
  { kind: 'window', label: 'Window', group: 'Openings', marker: 'WN' },
  { kind: 'curtain', label: 'Curtain', group: 'Openings', marker: 'CT' },
]

export const FINISHES: ReadonlyArray<{
  id: FinishId
  label: string
  color: string
}> = [
  { id: 'warm-white', label: 'Warm white', color: '#e9e4d8' },
  { id: 'sandstone', label: 'Sandstone', color: '#c7b59a' },
  { id: 'graphite', label: 'Graphite', color: '#727b80' },
  { id: 'terracotta', label: 'Terracotta', color: '#bb8069' },
  { id: 'sage', label: 'Sage', color: '#8fa99b' },
]

export const DEFAULT_FINISH_ID: FinishId = 'warm-white'

export function getPaletteItemLabel(item: PaletteItem): string {
  if (item.type === 'component') {
    return COMPONENTS.find((component) => component.kind === item.kind)?.label ?? item.kind
  }

  return FINISHES.find((finish) => finish.id === item.finishId)?.label ?? item.finishId
}
