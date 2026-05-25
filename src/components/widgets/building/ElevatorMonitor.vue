<template><div ref="containerRef" class="chart-container"></div></template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{ title?: string; data?: { name: string; current: number; total: number }[]; fontSize?: number; color?: string }>()
const containerRef = ref<HTMLElement | null>(null)
const d = props.data ?? [
  { name: 'A梯', current: 12, total: 23 }, { name: 'B梯', current: 8, total: 23 },
  { name: 'C梯', current: 5, total: 23 }, { name: 'D梯', current: 18, total: 23 }
]
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')
const options = computed(() => ({
  title: { text: props.title ?? '电梯运行监控', left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  grid: { left: '5%', right: '5%', bottom: '5%', top: '15%' },
  xAxis: { type: 'value' as const, max: 23, axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  yAxis: { type: 'category' as const, data: d.map(i => i.name), axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  series: [{ type: 'bar' as const, data: d.map(i => i.current), itemStyle: { color: '#4fc3f7', borderRadius: [0,4,4,0] }, barWidth: 20 }]
}))
useChart(containerRef, options)
</script>
<style lang="scss" scoped>.chart-container { width: 100%; height: 100%; }</style>
