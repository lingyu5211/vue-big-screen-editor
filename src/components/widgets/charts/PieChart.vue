<template>
  <div ref="containerRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{
  data?: { name: string; value: number }[]
  title?: string
  radius?: [string, string]
  fontSize?: number
  color?: string
}>()

const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')

const options = computed(() => ({
  title: { text: props.title, left: 'center', textStyle: { color: tc.value, fontSize: fz.value } },
  tooltip: { trigger: 'item' as const },
  legend: { bottom: 0, textStyle: { color: sc.value, fontSize: fz.value - 2 } },
  series: [{
    type: 'pie' as const,
    radius: props.radius ?? ['40%', '70%'],
    center: ['50%', '45%'],
    label: { color: sc.value, fontSize: fz.value - 2 },
    data: props.data ?? [
      { name: 'A类', value: 40 }, { name: 'B类', value: 30 },
      { name: 'C类', value: 20 }, { name: 'D类', value: 10 }
    ]
  }]
}))

useChart(containerRef, options)
</script>

<style lang="scss" scoped>
.chart-container { width: 100%; height: 100%; }
</style>
