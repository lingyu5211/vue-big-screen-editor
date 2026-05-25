<template><div ref="containerRef" class="chart-container"></div></template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{ data?: number[][]; title?: string; fontSize?: number; color?: string }>()
const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')
const options = computed(() => ({
  title: { text: props.title, left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  grid: { left: '3%', right: '4%', bottom: '5%', top: '15%', containLabel: true },
  xAxis: { type: 'value' as const, axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  yAxis: { type: 'value' as const, axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  series: [{ type: 'scatter' as const, data: props.data ?? [[10,20],[30,45],[50,60],[70,80],[90,95]], symbolSize: 10 }]
}))
useChart(containerRef, options)
</script>
<style lang="scss" scoped>.chart-container { width: 100%; height: 100%; }</style>
