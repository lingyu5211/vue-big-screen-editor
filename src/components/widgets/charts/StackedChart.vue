<template><div ref="containerRef" class="chart-container"></div></template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{ xData?: string[]; seriesData?: { name: string; data: number[] }[]; title?: string; fontSize?: number; color?: string }>()
const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')
const options = computed(() => ({
  title: { text: props.title, left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  tooltip: { trigger: 'axis' as const },
  legend: { bottom: 0, textStyle: { color: sc.value, fontSize: fz.value - 2 } },
  grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
  xAxis: { type: 'category' as const, data: props.xData ?? ['Q1','Q2','Q3','Q4'], axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  yAxis: { type: 'value' as const, axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  series: (props.seriesData ?? [
    { name: '能耗', data: [320, 302, 301, 334] },
    { name: '水耗', data: [120, 132, 101, 134] }
  ]).map(s => ({ name: s.name, type: 'bar' as const, data: s.data, stack: 'total' }))
}))
useChart(containerRef, options)
</script>
<style lang="scss" scoped>.chart-container { width: 100%; height: 100%; }</style>
