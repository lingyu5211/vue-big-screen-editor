<template>
  <div class="canvas-area" ref="containerRef" @dragover="handleDragOver" @drop="handleDrop">
    <div class="canvas-surface" :style="canvasStyle">
      <div class="canvas-grid" :style="gridStyle"></div>
      <div class="canvas-size-label">1920 × 1080</div>
      <DraggerWrapper
        v-for="comp in store.components"
        :key="comp.id"
        :component="comp"
        :canvas-w="store.canvasConfig.width"
        :canvas-h="store.canvasConfig.height"
      />
    </div>

    <div class="canvas-controls">
      <el-button-group>
        <el-button size="small" @click="zoomOut">-</el-button>
        <el-button size="small" disabled>{{ Math.round(scale * 100) }}%</el-button>
        <el-button size="small" @click="zoomIn">+</el-button>
        <el-button size="small" @click="fitScreen">适配</el-button>
      </el-button-group>
      <div v-if="outOfBoundsCount > 0" class="oob-warning" :title="oobTooltip">
        越界 {{ outOfBoundsCount }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useEditorStore } from '@/stores/editor'
import { useCanvas } from '@/composables/useCanvas'
import { useGrid } from '@/composables/useGrid'
import DraggerWrapper from './DraggerWrapper.vue'
import { widgetMetas } from '@/components/widgets/registry'
import { AddComponentCommand } from '@/utils/command'
import type { EditorComponent, WidgetStyle, WidgetEvents, LowcodeConfig } from '@/types'

const store = useEditorStore()
const containerRef = ref<HTMLElement | null>(null)
const { scale, zoomIn, zoomOut, fitScreen, initPanzoom, destroy } = useCanvas(containerRef)
const { gridStyle, snapToGrid } = useGrid()
const canvasStyle = store.canvasStyle

const outOfBoundsCount = computed(() => {
  const cw = store.canvasConfig.width
  const ch = store.canvasConfig.height
  return store.components.filter(c => isOutOfBounds(c, cw, ch)).length
})

const outOfBoundsList = computed(() =>
  store.components
    .filter(c => isOutOfBounds(c, store.canvasConfig.width, store.canvasConfig.height))
    .map(c => c.name)
)

const oobTooltip = computed(() =>
  outOfBoundsList.value.length ? '越界组件: ' + outOfBoundsList.value.join('、') : ''
)

function isOutOfBounds(c: EditorComponent, cw: number, ch: number): boolean {
  return c.x < 0 || c.y < 0 || c.x + c.w > cw || c.y + c.h > ch
}

// Drag-from-panel handlers
function handleDragOver(e: DragEvent) {
  e.preventDefault()
  e.dataTransfer!.dropEffect = 'copy'
}

function handleDrop(e: DragEvent) {
  e.preventDefault()
  const type = e.dataTransfer!.getData('application/widget-type')
  if (!type) return

  const meta = widgetMetas.find(m => m.type === type)
  if (!meta) return

  const canvasEl = containerRef.value!.querySelector('.canvas-surface')!
  const canvasRect = canvasEl.getBoundingClientRect()
  const canvasX = (e.clientX - canvasRect.left) / store.canvasConfig.scale - meta.defaultW / 2
  const canvasY = (e.clientY - canvasRect.top) / store.canvasConfig.scale - meta.defaultH / 2

  const defaultStyle: WidgetStyle = {
    opacity: 1, background: 'transparent', border: 'none',
    borderRadius: 0, boxShadow: '',
    fontColor: meta.defaultProps.color ?? '#fff',
    fontSize: meta.defaultProps.fontSize ?? 14
  }
  const defaultEvents: WidgetEvents = { click: '', dataChange: '' }
  const defaultLowcode: LowcodeConfig = {
    props: { ...meta.defaultProps },
    dataSource: 'static',
    staticData: null
  }

  const comp: EditorComponent = {
    id: store.genId(),
    type: meta.type,
    name: meta.name,
    x: Math.round(snapToGrid(canvasX)),
    y: Math.round(snapToGrid(canvasY)),
    w: meta.defaultW,
    h: meta.defaultH,
    rotation: 0,
    style: defaultStyle,
    events: defaultEvents,
    lowcode: defaultLowcode,
    zIndex: store.components.length + 1
  }

  const cmd = new AddComponentCommand(comp)
  store.history.execute(cmd)
}

onMounted(() => initPanzoom())
onUnmounted(() => destroy())
</script>

<style lang="scss" scoped>
.canvas-area {
  flex: 1; display: flex; align-items: center; justify-content: center;
  overflow: hidden;
  background:
    linear-gradient(45deg, #0a0e1a 25%, transparent 25%),
    linear-gradient(-45deg, #0a0e1a 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #0a0e1a 75%),
    linear-gradient(-45deg, transparent 75%, #0a0e1a 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
}
.canvas-surface {
  flex-shrink: 0; position: relative;
  border: 2px solid rgba(79, 195, 247, 0.5);
  box-shadow:
    0 0 0 4px rgba(79, 195, 247, 0.15),
    0 0 60px rgba(0, 0, 0, 0.6);
}
.canvas-grid {
  position: absolute; inset: 0; pointer-events: none; z-index: 0;
}
.canvas-size-label {
  position: absolute; right: 0; bottom: 0;
  padding: 2px 8px;
  background: rgba(0, 0, 0, 0.7);
  color: rgba(79, 195, 247, 0.6);
  font-size: 11px; font-family: monospace;
  border-top-left-radius: 4px;
  z-index: 20; pointer-events: none;
}
.canvas-controls {
  position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
  z-index: 10; display: flex; align-items: center; gap: 12px;
}
.oob-warning {
  background: rgba(244, 67, 54, 0.85);
  color: #fff; font-size: 12px; font-weight: bold;
  padding: 2px 10px; border-radius: 12px;
  white-space: nowrap; cursor: default;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
</style>
