<template>
  <div ref="containerRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{
  xData?: string[]
  seriesData?: { name: string; data: number[]; color?: string }[]
  title?: string
  horizontal?: boolean
  fontSize?: number
  color?: string
}>()

const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')

const options = computed(() => ({
  title: { text: props.title, left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  tooltip: { trigger: 'axis' as const },
  legend: { bottom: 0, textStyle: { color: sc.value, fontSize: fz.value - 2 } },
  grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
  xAxis: {
    type: props.horizontal ? 'value' as const : 'category' as const,
    data: props.horizontal ? undefined : (props.xData ?? ['周一','周二','周三','周四','周五']),
    axisLabel: { color: sc.value, fontSize: fz.value - 2 }
  },
  yAxis: {
    type: props.horizontal ? 'category' as const : 'value' as const,
    data: props.horizontal ? (props.xData ?? ['周一','周二','周三','周四','周五']) : undefined,
    axisLabel: { color: sc.value, fontSize: fz.value - 2 }
  },
  series: (props.seriesData ?? [{ name: '示例', data: [120, 200, 150, 80, 70] }]).map(s => ({
    name: s.name, type: 'bar' as const, data: s.data,
    itemStyle: { color: s.color ?? '#4fc3f7', borderRadius: [4,4,0,0] }
  }))
}))

useChart(containerRef, options)
</script>

<style lang="scss" scoped>
.chart-container { width: 100%; height: 100%; }
</style>
