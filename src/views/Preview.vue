<template>
  <div class="preview-page" ref="previewRef">
    <div class="preview-canvas" :style="canvasStyle">
      <div
        v-for="comp in components"
        :key="comp.id"
        class="preview-widget"
        :style="widgetStyle(comp)"
      >
        <component :is="getWidget(comp.type)" v-bind="mergedProps(comp)" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { widgetRegistry } from '@/components/widgets/registry'
import type { EditorComponent, CanvasConfig } from '@/types'

const previewRef = ref<HTMLElement | null>(null)
const canvasConfig = ref<CanvasConfig>({
  width: 1920, height: 1080, background: '#0a0d1a',
  gridSize: 10, snapToGrid: false, showGrid: false, scale: 1
})
const components = ref<EditorComponent[]>([])

onMounted(() => {
  const raw = sessionStorage.getItem('preview-project')
  if (raw) {
    const data = JSON.parse(raw)
    canvasConfig.value = data.canvasConfig
    components.value = data.components
  }
})

const canvasStyle = computed(() => ({
  width: canvasConfig.value.width + 'px',
  height: canvasConfig.value.height + 'px',
  background: canvasConfig.value.background,
  position: 'relative' as const,
  overflow: 'hidden',
  transform: 'scale(0.8)',
  transformOrigin: 'top left'
}))

function widgetStyle(comp: EditorComponent) {
  return {
    position: 'absolute' as const,
    left: comp.x + 'px', top: comp.y + 'px',
    width: comp.w + 'px', height: comp.h + 'px',
    zIndex: comp.zIndex,
    transform: `rotate(${comp.rotation}deg)`,
    opacity: comp.style.opacity,
    background: comp.style.background,
    border: comp.style.border,
    borderRadius: comp.style.borderRadius + 'px',
    boxShadow: comp.style.boxShadow,
    color: comp.style.fontColor,
    fontSize: comp.style.fontSize + 'px'
  }
}

function mergedProps(comp: EditorComponent) {
  return {
    ...comp.lowcode.props,
    fontSize: comp.style.fontSize,
    color: comp.style.fontColor,
  }
}

function getWidget(type: string) {
  return widgetRegistry.get(type) ?? { template: '<div>组件未注册</div>' }
}
</script>

<style lang="scss" scoped>
.preview-page {
  width: 100vw; height: 100vh; background: #000;
  display: flex; align-items: center; justify-content: center; overflow: hidden;
}
.preview-widget { pointer-events: none; }
</style>
