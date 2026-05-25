<template>
  <div class="editor-layout">
    <Toolbar />
    <div class="editor-body">
      <MaterialPanel />
      <Canvas />
      <PropertiesPanel />
    </div>
  </div>
</template>

<script setup lang="ts">
import Toolbar from '@/components/editor/Toolbar.vue'
import MaterialPanel from '@/components/editor/MaterialPanel.vue'
import Canvas from '@/components/editor/Canvas.vue'
import PropertiesPanel from '@/components/editor/PropertiesPanel.vue'
</script>

<style lang="scss" scoped>
.editor-layout { width: 100vw; height: 100vh; display: flex; flex-direction: column; background: #0f1325; }
.editor-body { flex: 1; display: flex; overflow: hidden; }
</style>
