import { ref, type Ref } from 'vue'
import { useEditorStore } from '@/stores/editor'

export function useCanvas(containerRef: Ref<HTMLElement | null>) {
  const store = useEditorStore()
  const scale = ref(1)
  const offsetX = ref(0)
  const offsetY = ref(0)
  let panzoomInstance: any = null

  async function initPanzoom() {
    if (!containerRef.value) return
    const Panzoom = (await import('panzoom')).default
    const canvas = containerRef.value.querySelector('.canvas-surface') as HTMLElement
    if (!canvas) return

    panzoomInstance = Panzoom(canvas, {
      maxZoom: 3,
      minZoom: 0.2,
      bounds: true,
      boundsPadding: 0.2,
    })

    panzoomInstance.on('zoom', (e: any) => {
      const s = e.getTransform().scale
      scale.value = s
      store.canvasConfig.scale = s
    })

    panzoomInstance.on('pan', (e: any) => {
      const t = e.getTransform()
      offsetX.value = t.x
      offsetY.value = t.y
    })

    // Initial fit-to-screen
    fitScreen()
  }

  function zoomTo(value: number) {
    if (panzoomInstance) {
      panzoomInstance.zoomTo(0, 0, value)
      scale.value = value
      store.canvasConfig.scale = value
    }
  }

  function zoomIn() { zoomTo(Math.min(scale.value + 0.1, 3)) }
  function zoomOut() { zoomTo(Math.max(scale.value - 0.1, 0.2)) }

  function fitScreen() {
    if (!containerRef.value) return
    const container = containerRef.value
    const canvasW = store.canvasConfig.width
    const canvasH = store.canvasConfig.height
    const containerW = container.clientWidth
    const containerH = container.clientHeight
    const padding = 0.85
    const sx = (containerW * padding) / canvasW
    const sy = (containerH * padding) / canvasH
    const s = Math.min(sx, sy, 1)
    zoomTo(Math.max(s, 0.2))
  }

  function destroy() {
    if (panzoomInstance) panzoomInstance.dispose()
  }

  return { scale, offsetX, offsetY, initPanzoom, zoomIn, zoomOut, fitScreen, destroy }
}
