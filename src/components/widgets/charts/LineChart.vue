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
  smooth?: boolean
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
    type: 'category' as const,
    data: props.xData ?? ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    axisLabel: { color: sc.value, fontSize: fz.value - 2 },
    boundaryGap: false
  },
  yAxis: { type: 'value' as const, axisLabel: { color: sc.value, fontSize: fz.value - 2 } },
  series: (props.seriesData ?? [{ name: '示例', data: [820, 932, 901, 934, 1290, 1330, 1320] }]).map(s => ({
    name: s.name, type: 'line' as const, data: s.data,
    smooth: props.smooth ?? true,
    itemStyle: { color: s.color ?? '#4fc3f7' },
    areaStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1,
      colorStops: [{ offset: 0, color: s.color ?? '#4fc3f7' }, { offset: 1, color: 'transparent' }] } }
  }))
}))

useChart(containerRef, options)
</script>

<style lang="scss" scoped>
.chart-container { width: 100%; height: 100%; }
</style>
