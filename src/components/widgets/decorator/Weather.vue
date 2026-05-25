<template>
  <div class="weather" :style="{ color: color ?? '#fff' }">
    <div class="weather-temp" :style="{ fontSize: (fontSize ?? 36) + 'px' }">{{ temp ?? 26 }}°</div>
    <div class="weather-desc" :style="{ fontSize: ((fontSize ?? 36) * 0.45) + 'px' }">{{ desc ?? '晴' }}</div>
    <div class="weather-loc" :style="{ fontSize: ((fontSize ?? 36) * 0.35) + 'px' }">{{ location ?? '深圳·智慧云厦' }}</div>
  </div>
</template>
<script setup lang="ts">
defineProps<{ temp?: number; desc?: string; location?: string; color?: string; fontSize?: number }>()
</script>
<style lang="scss" scoped>
.weather { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; }
.weather-temp { font-weight: bold; }
.weather-desc { margin-top: 4px; }
.weather-loc { margin-top: 8px; opacity: 0.7; }
</style>
