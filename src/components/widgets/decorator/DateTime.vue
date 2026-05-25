<template>
  <div class="date-time" :style="{ fontSize: (fontSize ?? 16) + 'px', color: color ?? '#fff', textAlign: 'center' }">
    {{ timeStr }}
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
defineProps<{ fontSize?: number; color?: string; format?: string }>()
const timeStr = ref('')
let timer: number
function update() {
  const now = new Date()
  timeStr.value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`
}
onMounted(() => { update(); timer = window.setInterval(update, 1000) })
onUnmounted(() => clearInterval(timer))
</script>
<style lang="scss" scoped>.date-time { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }</style>
