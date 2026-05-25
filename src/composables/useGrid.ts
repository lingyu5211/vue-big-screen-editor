import { computed } from 'vue'
import { useEditorStore } from '@/stores/editor'

export function useGrid() {
  const store = useEditorStore()

  const gridStyle = computed(() => {
    const size = store.canvasConfig.gridSize
    if (!store.canvasConfig.showGrid) return {}
    return {
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
      `,
      backgroundSize: `${size}px ${size}px`
    }
  })

  function snapToGrid(value: number): number {
    if (!store.canvasConfig.snapToGrid) return value
    const gs = store.canvasConfig.gridSize
    return Math.round(value / gs) * gs
  }

  return { gridStyle, snapToGrid }
}
