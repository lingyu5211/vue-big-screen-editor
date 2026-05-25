<template><div ref="containerRef" class="chart-container"></div></template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{ title?: string; hours?: string[]; days?: string[]; data?: number[][]; fontSize?: number; color?: string }>()
const containerRef = ref<HTMLElement | null>(null)
const h = props.hours ?? ['00:00','02:00','04:00','06:00','08:00','10:00','12:00','14:00','16:00','18:00','20:00','22:00']
const d = props.days ?? ['B1','F1','F2','F3','F4','F5','F6']
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')
const options = computed(() => ({
  title: { text: props.title ?? '楼层能耗热力图', left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  grid: { left: '8%', right: '5%', bottom: '5%', top: '15%' },
  xAxis: { type: 'category' as const, data: h, axisLabel: { color: sc.value, fontSize: fz.value - 4 } },
  yAxis: { type: 'category' as const, data: d, axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  visualMap: { min: 0, max: 100, calculable: true, orient: 'horizontal' as const, left: 'center', bottom: 0, textStyle: { color: sc.value, fontSize: fz.value - 4 } },
  series: [{ type: 'heatmap' as const, data: props.data ?? [], label: { show: true, color: tc.value, fontSize: fz.value - 4 } }]
}))
useChart(containerRef, options)
</script>
<style lang="scss" scoped>.chart-container { width: 100%; height: 100%; }</style>
