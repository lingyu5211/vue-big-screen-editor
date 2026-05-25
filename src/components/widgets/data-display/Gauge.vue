<template><div ref="containerRef" class="chart-container"></div></template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChart } from '@/composables/useChart'

const props = defineProps<{ value?: number; title?: string; min?: number; max?: number; fontSize?: number; color?: string }>()
const containerRef = ref<HTMLElement | null>(null)
const fz = computed(() => props.fontSize ?? 14)
const tc = computed(() => props.color ?? '#fff')
const sc = computed(() => props.color ?? '#8892a4')
const options = computed(() => ({
  title: { text: props.title, left: 'center', bottom: 5, textStyle: { color: sc.value, fontSize: fz.value - 2 } },
  series: [{ type: 'gauge' as const, center: ['50%', '55%'], radius: '85%',
    axisLine: { lineStyle: { color: [[0.6, '#4fc3f7'], [0.8, '#ffa726'], [1, '#ef5350']], width: 8 } },
    detail: { formatter: '{value}', color: tc.value, fontSize: fz.value + 6 },
    data: [{ value: props.value ?? 60 }], min: props.min ?? 0, max: props.max ?? 100 }]
}))
useChart(containerRef, options)
</script>
<style lang="scss" scoped>.chart-container { width: 100%; height: 100%; }</style>
