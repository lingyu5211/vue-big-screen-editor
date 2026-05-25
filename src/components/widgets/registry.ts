import type { WidgetMeta } from '@/types'

export const widgetMetas: WidgetMeta[] = [
  // 基础图表
  { type: 'bar-chart', name: '柱状图', category: 'chart', icon: 'DataAnalysis', defaultW: 400, defaultH: 300, defaultProps: { title: '能耗统计', xData: ['周一','周二','周三','周四','周五'], seriesData: [{ name: '示例', data: [120, 200, 150, 80, 70] }] } },
  { type: 'line-chart', name: '折线图', category: 'chart', icon: 'DataLine', defaultW: 400, defaultH: 300, defaultProps: { title: '趋势变化', xData: ['周一','周二','周三','周四','周五','周六','周日'], seriesData: [{ name: '示例', data: [820, 932, 901, 934, 1290, 1330, 1320] }] } },
  { type: 'pie-chart', name: '饼图', category: 'chart', icon: 'PieChart', defaultW: 300, defaultH: 300, defaultProps: { title: '占比分布', data: [{ name: 'A类', value: 40 }, { name: 'B类', value: 30 }, { name: 'C类', value: 20 }, { name: 'D类', value: 10 }] } },
  { type: 'radar-chart', name: '雷达图', category: 'chart', icon: 'TrendCharts', defaultW: 350, defaultH: 350, defaultProps: { title: '多维评估', indicator: [{ name: '能耗', max: 100 }, { name: '安防', max: 100 }, { name: '环境', max: 100 }, { name: '设备', max: 100 }, { name: '交通', max: 100 }], data: [{ name: '当前', value: [80, 65, 90, 70, 85] }] } },
  { type: 'scatter-chart', name: '散点图', category: 'chart', icon: 'Grid', defaultW: 400, defaultH: 300, defaultProps: { title: '相关性分析', data: [[10, 20], [30, 45], [50, 60], [70, 80], [90, 95]] } },
  { type: 'stacked-chart', name: '堆叠图', category: 'chart', icon: 'Histogram', defaultW: 400, defaultH: 300, defaultProps: { title: '能耗对比', xData: ['Q1', 'Q2', 'Q3', 'Q4'], seriesData: [{ name: '能耗', data: [320, 302, 301, 334] }, { name: '水耗', data: [120, 132, 101, 134] }] } },
  // 楼宇专题
  { type: 'energy-heatmap', name: '能耗热力图', category: 'building', icon: 'Sunny', defaultW: 400, defaultH: 300, defaultProps: { title: '楼层能耗热力图' } },
  { type: 'device-status', name: '设备状态', category: 'building', icon: 'Monitor', defaultW: 400, defaultH: 300, defaultProps: { title: '设备运行状态' } },
  { type: 'env-panel', name: '环境监测', category: 'building', icon: 'Odometer', defaultW: 400, defaultH: 300, defaultProps: { title: '环境监测', temp: 24, humidity: 55 } },
  { type: 'elevator-monitor', name: '电梯监控', category: 'building', icon: 'Sort', defaultW: 350, defaultH: 400, defaultProps: { title: '电梯运行监控' } },
  // 装饰元素
  { type: 'border-box', name: '边框装饰', category: 'decorator', icon: 'Picture', defaultW: 300, defaultH: 200, defaultProps: { color: '#4fc3f7', borderWidth: 2, borderRadius: 8 } },
  { type: 'title-text', name: '标题文字', category: 'decorator', icon: 'EditPen', defaultW: 400, defaultH: 60, defaultProps: { text: '智慧云厦数据监控中心', fontSize: 28, color: '#fff', align: 'center' } },
  { type: 'date-time', name: '日期时间', category: 'decorator', icon: 'Clock', defaultW: 300, defaultH: 40, defaultProps: { fontSize: 16, color: '#4fc3f7' } },
  { type: 'weather', name: '天气组件', category: 'decorator', icon: 'PartlyCloudy', defaultW: 200, defaultH: 200, defaultProps: { temp: 26, desc: '晴', location: '深圳·智慧云厦', color: '#fff' } },
  { type: 'background', name: '背景图', category: 'decorator', icon: 'PictureFilled', defaultW: 1920, defaultH: 1080, defaultProps: { bgColor: '#0a0d1a' } },
  // 数据展示
  { type: 'number-flipper', name: '数字翻牌器', category: 'data-display', icon: 'Odometer', defaultW: 200, defaultH: 80, defaultProps: { value: 12856, title: '今日能耗', unit: 'kWh', fontSize: 36, color: '#4fc3f7' } },
  { type: 'scroll-table', name: '滚动表格', category: 'data-display', icon: 'List', defaultW: 400, defaultH: 300, defaultProps: { title: '能耗明细' } },
  { type: 'ring-progress', name: '环形进度', category: 'data-display', icon: 'Loading', defaultW: 200, defaultH: 200, defaultProps: { percent: 78, title: '节能完成率', color: '#4fc3f7' } },
  { type: 'gauge', name: '仪表盘', category: 'data-display', icon: 'Speed', defaultW: 250, defaultH: 200, defaultProps: { value: 62, title: '设备负载率', min: 0, max: 100 } },
  { type: 'rank-list', name: '排名列表', category: 'data-display', icon: 'Trophy', defaultW: 350, defaultH: 300, defaultProps: { title: '楼栋能耗排名' } },
]

export const widgetCategories = [
  { key: 'chart', label: '基础图表' },
  { key: 'building', label: '楼宇专题' },
  { key: 'decorator', label: '装饰元素' },
  { key: 'data-display', label: '数据展示' },
] as const

// Widget type -> category folder mapping
const widgetFileMap: Record<string, string> = {
  'bar-chart': 'charts/BarChart.vue',
  'line-chart': 'charts/LineChart.vue',
  'pie-chart': 'charts/PieChart.vue',
  'radar-chart': 'charts/RadarChart.vue',
  'scatter-chart': 'charts/ScatterChart.vue',
  'stacked-chart': 'charts/StackedChart.vue',
  'energy-heatmap': 'building/EnergyHeatmap.vue',
  'device-status': 'building/DeviceStatus.vue',
  'env-panel': 'building/EnvironmentPanel.vue',
  'elevator-monitor': 'building/ElevatorMonitor.vue',
  'border-box': 'decorator/BorderBox.vue',
  'title-text': 'decorator/TitleText.vue',
  'date-time': 'decorator/DateTime.vue',
  'weather': 'decorator/Weather.vue',
  'background': 'decorator/Background.vue',
  'number-flipper': 'data-display/NumberFlipper.vue',
  'scroll-table': 'data-display/ScrollTable.vue',
  'ring-progress': 'data-display/RingProgress.vue',
  'gauge': 'data-display/Gauge.vue',
  'rank-list': 'data-display/RankList.vue',
}

// Eager import: all widgets loaded synchronously at module init
const widgetModules = import.meta.glob('./**/*.vue', { eager: true })

export const widgetRegistry = new Map<string, any>()

widgetMetas.forEach(meta => {
  const relativePath = widgetFileMap[meta.type]
  if (relativePath) {
    const mod = widgetModules[`./${relativePath}`] as { default: any } | undefined
    if (mod?.default) {
      widgetRegistry.set(meta.type, mod.default)
    }
  }
})
