<template><div ref="containerRef" class="chart-container"></div></template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{ percent?: number; title?: string; color?: string; fontSize?: number }>()
const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#8892a4')
const options = computed(() => ({
  title: { text: props.title, left: 'center', bottom: 5, textStyle: { color: tc.value, fontSize: fz.value - 2 } },
  series: [{
    type: 'pie' as const, radius: ['65%', '80%'], center: ['50%', '45%'],
    label: { show: true, position: 'center' as const, formatter: `{c}%`, fontSize: fz.value + 4, color: '#fff' },
    data: [
      { value: props.percent ?? 75, itemStyle: { color: props.color ?? '#4fc3f7' } },
      { value: 100 - (props.percent ?? 75), itemStyle: { color: '#2a2f4a' } }
    ]
  }]
}))
useChart(containerRef, options)
</script>
<style lang="scss" scoped>.chart-container { width: 100%; height: 100%; }</style>
