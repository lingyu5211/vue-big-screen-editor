<template>
  <div class="scroll-table-wrap">
    <div class="scroll-title" :style="titleStyle">{{ title ?? '数据表格' }}</div>
    <div class="scroll-body">
      <el-table :data="tableData" size="small" dark style="width:100%;background:transparent;">
        <el-table-column v-for="col in columns" :key="col.prop" :prop="col.prop" :label="col.label" :width="col.width" />
      </el-table>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{
  title?: string; columns?: { prop: string; label: string; width?: string }[]
  rows?: Record<string, any>[]
  fontSize?: number; color?: string
}>()
const columns = computed(() => props.columns ?? [
  { prop: 'name', label: '名称' }, { prop: 'value', label: '数值' }, { prop: 'rate', label: '占比' }
])
const tableData = computed(() => props.rows ?? [
  { name: '空调能耗', value: '3,200 kWh', rate: '35%' },
  { name: '照明能耗', value: '1,800 kWh', rate: '20%' },
  { name: '电梯能耗', value: '1,500 kWh', rate: '16%' },
  { name: '设备能耗', value: '2,100 kWh', rate: '23%' },
  { name: '其他', value: '550 kWh', rate: '6%' },
])
const titleStyle = computed(() => ({ color: props.color ?? '#fff', fontSize: (props.fontSize ?? 14) + 'px' }))
</script>
<style lang="scss" scoped>
.scroll-table-wrap { width: 100%; height: 100%; padding: 8px; }
.scroll-title { text-align: center; margin-bottom: 6px; }
.scroll-body { height: calc(100% - 30px); overflow: hidden; }
</style>
