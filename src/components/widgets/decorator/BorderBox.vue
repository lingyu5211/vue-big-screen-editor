<template>
  <div class="border-box" :style="{ borderColor: color ?? '#4fc3f7', borderWidth: (borderWidth ?? 2) + 'px', borderRadius: (borderRadius ?? 0) + 'px' }">
    <slot />
  </div>
</template>
<script setup lang="ts">
defineProps<{ color?: string; borderWidth?: number; borderRadius?: number }>()
</script>
<style lang="scss" scoped>
.border-box { width: 100%; height: 100%; border-style: solid; position: relative; }
</style>
