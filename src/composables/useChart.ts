import { ref, onMounted, onUnmounted, watch, type Ref } from 'vue'
import * as echarts from 'echarts'

export function useChart(containerRef: Ref<HTMLElement | null>, options: Ref<any>) {
  const chartInstance = ref<echarts.ECharts | null>(null)

  function initChart() {
    if (!containerRef.value) return
    chartInstance.value = echarts.init(containerRef.value)
    chartInstance.value.setOption(options.value)
  }

  function updateChart() {
    if (chartInstance.value && options.value) {
      chartInstance.value.setOption(options.value, true)
    }
  }

  function resize() {
    chartInstance.value?.resize()
  }

  watch(options, updateChart, { deep: true })

  onMounted(() => {
    initChart()
    window.addEventListener('resize', resize)
  })

  onUnmounted(() => {
    chartInstance.value?.dispose()
    window.removeEventListener('resize', resize)
  })

  return { chartInstance, updateChart }
}
