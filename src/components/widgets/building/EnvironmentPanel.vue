<template><div ref="containerRef" class="chart-container"></div></template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{ title?: string; temp?: number; humidity?: number; pm25?: number; co2?: number; fontSize?: number; color?: string }>()
const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')
const options = computed(() => ({
  title: { text: props.title ?? '环境监测', left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  series: [
    { type: 'gauge' as const, center: ['25%', '55%'], radius: '70%',
      title: { show: true, offsetCenter: [0, '80%'], color: sc.value, fontSize: fz.value - 4 },
      detail: { formatter: '{value}°C', color: tc.value, fontSize: fz.value + 2 },
      data: [{ value: props.temp ?? 24, name: '温度' }], min: 0, max: 50 },
    { type: 'gauge' as const, center: ['75%', '55%'], radius: '70%',
      title: { show: true, offsetCenter: [0, '80%'], color: sc.value, fontSize: fz.value - 4 },
      detail: { formatter: '{value}%', color: tc.value, fontSize: fz.value + 2 },
      data: [{ value: props.humidity ?? 55, name: '湿度' }], min: 0, max: 100 },
  ]
}))
useChart(containerRef, options)
</script>
<style lang="scss" scoped>.chart-container { width: 100%; height: 100%; }</style>
