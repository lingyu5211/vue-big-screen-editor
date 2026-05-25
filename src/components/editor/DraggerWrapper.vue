<template>
  <div
    class="dragger-wrapper"
    :class="{ selected: isSelected, 'out-of-bounds': outOfBounds }"
  >
    <ESDrager
      :width="component.w"
      :height="component.h"
      :left="component.x"
      :top="component.y"
      :angle="component.rotation"
      :resizable="true"
      :rotatable="true"
      :scaleRatio="store.canvasConfig.scale"
      :selected="isSelected"
      :snapToGrid="store.canvasConfig.snapToGrid"
      :gridX="store.canvasConfig.gridSize"
      :gridY="store.canvasConfig.gridSize"
      @drag-end="handleDragEnd"
      @resize-end="handleResizeEnd"
      @rotate-end="handleRotateEnd"
    >
      <div class="drag-handle" v-if="isSelected">
        <span class="comp-name">{{ component.name }}</span>
        <el-button
          class="delete-btn"
          size="small"
          circle
          type="danger"
          :icon="Close"
          @click.stop="handleDelete"
        />
      </div>
      <div class="oob-indicator" v-if="outOfBounds && !isSelected" title="组件超出画布边界">
        <span class="oob-icon">!</span>
      </div>
      <div class="widget-content" :style="widgetStyles" @mousedown="onSelect(component.id)">
        <component :is="widgetComponent" v-bind="mergedProps" />
      </div>
    </ESDrager>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Close } from '@element-plus/icons-vue'
import { ESDrager, type DragData } from 'es-drager'
import 'es-drager/lib/style.css'
import { useEditorStore } from '@/stores/editor'
import { useDragger } from '@/composables/useDragger'
import { widgetRegistry } from '@/components/widgets/registry'
import type { EditorComponent } from '@/types'

const props = defineProps<{
  component: EditorComponent
  canvasW: number
  canvasH: number
}>()
const store = useEditorStore()
const { onDragEnd, onResizeEnd, onRotateEnd, onDelete, onSelect } = useDragger()

const isSelected = computed(() => store.selectedId === props.component.id)

const outOfBounds = computed(() => {
  const c = props.component
  return c.x < 0 || c.y < 0 || c.x + c.w > props.canvasW || c.y + c.h > props.canvasH
})

const widgetComponent = computed(() =>
  widgetRegistry.get(props.component.type) ?? { template: '<div>组件未注册</div>' }
)

const mergedProps = computed(() => ({
  ...props.component.lowcode.props,
  fontSize: props.component.style.fontSize,
  color: props.component.style.fontColor,
}))

const widgetStyles = computed(() => ({
  opacity: props.component.style.opacity,
  background: props.component.style.background,
  border: props.component.style.border,
  borderRadius: props.component.style.borderRadius + 'px',
  boxShadow: props.component.style.boxShadow,
  color: props.component.style.fontColor,
  fontSize: props.component.style.fontSize + 'px',
}))

function handleDragEnd(data: DragData) {
  const prev = {
    x: props.component.x,
    y: props.component.y,
    w: props.component.w,
    h: props.component.h,
    rotation: props.component.rotation
  }
  const next = {
    x: data.left,
    y: data.top,
    w: data.width,
    h: data.height,
    rotation: data.angle
  }
  onDragEnd(props.component.id, prev, next)
}

function handleResizeEnd(data: DragData) {
  const prev = {
    x: props.component.x,
    y: props.component.y,
    w: props.component.w,
    h: props.component.h,
    rotation: props.component.rotation
  }
  const next = {
    x: data.left,
    y: data.top,
    w: data.width,
    h: data.height,
    rotation: data.angle
  }
  onResizeEnd(props.component.id, prev, next)
}

function handleRotateEnd(data: DragData) {
  const prev = {
    x: props.component.x,
    y: props.component.y,
    w: props.component.w,
    h: props.component.h,
    rotation: props.component.rotation
  }
  const next = {
    x: data.left,
    y: data.top,
    w: data.width,
    h: data.height,
    rotation: data.angle
  }
  onRotateEnd(props.component.id, prev, next)
}

function handleDelete() {
  onDelete(props.component)
}
</script>

<style lang="scss" scoped>
.dragger-wrapper {
  cursor: move;
  &.selected {
    outline: 2px solid #4fc3f7;
    outline-offset: 2px;
  }
  &.out-of-bounds {
    outline: 2px dashed rgba(244, 67, 54, 0.6);
    outline-offset: 1px;
  }
  &.selected.out-of-bounds {
    outline: 2px solid #f44336;
    outline-offset: 2px;
  }
}
.widget-content {
  width: 100%; height: 100%; overflow: hidden;
}
.drag-handle {
  position: absolute; top: -32px; left: 0; right: 0;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 4px; z-index: 10;
}
.comp-name { color: #4fc3f7; font-size: 12px; }
.delete-btn { width: 20px; height: 20px; }
.oob-indicator {
  position: absolute; top: 4px; right: 4px; z-index: 15;
  pointer-events: none;
}
.oob-icon {
  display: flex; align-items: center; justify-content: center;
  width: 18px; height: 18px;
  background: rgba(244, 67, 54, 0.9);
  color: #fff; font-size: 11px; font-weight: bold;
  border-radius: 50%;
}
</style>
