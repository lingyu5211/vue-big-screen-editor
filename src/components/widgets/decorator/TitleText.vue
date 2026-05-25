<template>
  <div class="title-text" :style="titleStyle">
    {{ text }}
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import type { CSSProperties } from 'vue'

const props = withDefaults(defineProps<{ text?: string; fontSize?: number; color?: string; align?: string }>(), {
  text: '标题', fontSize: 28, color: '#fff', align: 'center'
})

const titleStyle = computed<CSSProperties>(() => ({
  fontSize: `${props.fontSize}px`,
  color: props.color,
  textAlign: props.align as CSSProperties['textAlign']
}))
</script>
<style lang="scss" scoped>
.title-text { font-weight: bold; letter-spacing: 2px; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
</style>
