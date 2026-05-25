<template>
  <div class="number-flipper" :style="{ color: color ?? '#4fc3f7' }">
    <div class="flipper-title" :style="{ fontSize: ((fontSize ?? 36) * 0.4) + 'px' }">{{ title }}</div>
    <div class="flipper-value" :style="{ fontSize: (fontSize ?? 36) + 'px' }">
      {{ animatedValue.toLocaleString() }}
    </div>
    <div class="flipper-unit" v-if="unit" :style="{ fontSize: ((fontSize ?? 36) * 0.35) + 'px' }">{{ unit }}</div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
const props = defineProps<{ value?: number; title?: string; unit?: string; fontSize?: number; color?: string }>()
const animatedValue = ref(0)
watch(() => props.value, (v) => {
  const start = animatedValue.value
  const end = v ?? 0
  const duration = 1000
  const startTime = Date.now()
  function animate() {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    animatedValue.value = Math.round(start + (end - start) * progress)
    if (progress < 1) requestAnimationFrame(animate)
  }
  animate()
})
onMounted(() => { if (props.value) animatedValue.value = props.value })
</script>
<style lang="scss" scoped>
.number-flipper { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; }
.flipper-title { opacity: 0.7; }
.flipper-value { font-weight: bold; font-family: 'DIN', monospace; }
.flipper-unit { opacity: 0.6; margin-top: 4px; }
</style>
