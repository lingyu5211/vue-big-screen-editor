import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useHistoryStore } from './history'
import type { EditorComponent, CanvasConfig } from '@/types'

export const useEditorStore = defineStore('editor', () => {
  const history = useHistoryStore()

  const components = ref<EditorComponent[]>([])
  const selectedId = ref<string | null>(null)
  const canvasConfig = ref<CanvasConfig>({
    width: 1920, height: 1080, background: '#0a0d1a',
    gridSize: 10, snapToGrid: true, showGrid: true, scale: 1
  })

  const selectedComponent = computed(() =>
    components.value.find(c => c.id === selectedId.value) ?? null
  )

  function genId(): string {
    return `widget_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  }

  function addComponent(comp: EditorComponent) {
    components.value.push(comp)
  }

  function removeComponent(id: string) {
    components.value = components.value.filter(c => c.id !== id && c.group !== id)
    if (selectedId.value === id) selectedId.value = null
  }

  function updateComponent(id: string, patch: Partial<EditorComponent>) {
    const idx = components.value.findIndex(c => c.id === id)
    if (idx !== -1) Object.assign(components.value[idx], patch)
  }

  function selectComponent(id: string | null) {
    selectedId.value = id
  }

  function setComponents(list: EditorComponent[]) {
    components.value = list
  }

  const canvasStyle = computed(() => ({
    width: `${canvasConfig.value.width}px`,
    height: `${canvasConfig.value.height}px`,
    background: canvasConfig.value.background
  }))

  return {
    components, selectedId, selectedComponent, canvasConfig,
    history, genId,
    addComponent, removeComponent, updateComponent, selectComponent, setComponents,
    canvasStyle
  }
})
