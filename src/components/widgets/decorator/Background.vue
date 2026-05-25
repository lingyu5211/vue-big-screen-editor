<template>
  <div class="background" :style="bgStyle" />
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ url?: string; bgColor?: string }>()
const bgStyle = computed(() => props.url
  ? { backgroundImage: `url(${props.url})`, backgroundSize: 'cover', backgroundPosition: 'center' }
  : { backgroundColor: props.bgColor ?? '#0a0d1a' })
</script>
<style lang="scss" scoped>
.background { width: 100%; height: 100%; }
</style>
