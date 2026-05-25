<template>
  <div ref="containerRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{
  indicator?: { name: string; max: number }[]
  data?: { name: string; value: number[] }[]
  title?: string
  fontSize?: number
  color?: string
}>()

const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')

const options = computed(() => ({
  title: { text: props.title, left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  legend: { bottom: 0, textStyle: { color: sc.value, fontSize: fz.value - 2 } },
  radar: {
    indicator: props.indicator ?? [
      { name: '能耗', max: 100 }, { name: '安防', max: 100 },
      { name: '环境', max: 100 }, { name: '设备', max: 100 }, { name: '交通', max: 100 }
    ],
    axisName: { color: sc.value, fontSize: fz.value - 2 }
  },
  series: [{
    type: 'radar' as const,
    data: props.data ?? [{ name: '当前', value: [80, 65, 90, 70, 85] }]
  }]
}))

useChart(containerRef, options)
</script>

<style lang="scss" scoped>
.chart-container { width: 100%; height: 100%; }
</style>
