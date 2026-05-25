<template>
  <div class="material-panel" :class="{ expanded }">
    <div class="panel-toggle" @click="expanded = !expanded">
      <el-icon :size="20"><component :is="expanded ? 'DArrowLeft' : 'DArrowRight'" /></el-icon>
      <span v-if="expanded" class="toggle-text">物料库</span>
    </div>

    <div v-if="expanded" class="panel-content">
      <div v-for="cat in widgetCategories" :key="cat.key" class="category">
        <div class="category-title">{{ cat.label }}</div>
        <div class="widget-list">
          <div
            v-for="meta in getWidgetsByCategory(cat.key)"
            :key="meta.type"
            class="widget-item"
            draggable="true"
            @dragstart="handleDragStart($event, meta)"
          >
            <el-icon :size="24"><component :is="meta.icon" /></el-icon>
            <span class="widget-name">{{ meta.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { widgetMetas, widgetCategories } from '@/components/widgets/registry'
import type { WidgetMeta } from '@/types'

const expanded = ref(false)

function getWidgetsByCategory(cat: string): WidgetMeta[] {
  return widgetMetas.filter(m => m.category === cat)
}

function handleDragStart(e: DragEvent, meta: WidgetMeta) {
  e.dataTransfer!.setData('application/widget-type', meta.type)
  e.dataTransfer!.effectAllowed = 'copy'
}
</script>

<style lang="scss" scoped>
.material-panel {
  flex-shrink: 0; background: #1a1f3a; border-right: 1px solid #2a2f4a;
  color: #fff; transition: width 0.2s; overflow: hidden;
  width: 40px;
  &.expanded { width: 240px; }
}
.panel-toggle {
  height: 40px; display: flex; align-items: center; justify-content: center;
  cursor: pointer; border-bottom: 1px solid #2a2f4a; gap: 8px; padding: 0 8px;
  &:hover { background: #22284a; }
}
.toggle-text { font-size: 14px; white-space: nowrap; }
.panel-content { padding: 8px; overflow-y: auto; height: calc(100% - 40px); }
.category { margin-bottom: 16px; }
.category-title { font-size: 12px; color: #8892a4; margin-bottom: 8px; padding-left: 4px; }
.widget-list { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.widget-item {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  padding: 10px 4px; border-radius: 6px; cursor: grab;
  background: #0f1325; border: 1px solid #2a2f4a;
  transition: all 0.15s;
  &:hover { border-color: #4fc3f7; background: #1a2540; }
  &:active { cursor: grabbing; }
}
.widget-name { font-size: 11px; text-align: center; }
</style>
