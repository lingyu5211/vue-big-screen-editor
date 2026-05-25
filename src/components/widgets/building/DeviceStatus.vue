<template>
  <div class="device-status-panel">
    <div class="panel-title" :style="titleStyle">{{ title }}</div>
    <el-table :data="tableData" size="small" dark style="width:100%;background:transparent;">
      <el-table-column prop="name" label="设备名称" />
      <el-table-column prop="floor" label="楼层" width="80" />
      <el-table-column label="状态" width="90">
        <template #default="{ row }">
          <el-tag :type="row.status === '正常' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="runtime" label="运行时长" width="100" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ title?: string; devices?: { name: string; floor: string; status: string; runtime: string }[]; fontSize?: number; color?: string }>()
const tableData = computed(() => props.devices ?? [
  { name: '1号冷水机组', floor: 'B1', status: '正常', runtime: '128h' },
  { name: '2号冷却塔', floor: 'F6', status: '正常', runtime: '95h' },
  { name: 'AHU-3F-01', floor: 'F3', status: '故障', runtime: '0h' },
  { name: '电梯A', floor: 'F1', status: '正常', runtime: '320h' },
  { name: '消防泵', floor: 'B1', status: '正常', runtime: '50h' },
])
const titleStyle = computed(() => ({ color: props.color ?? '#fff', fontSize: (props.fontSize ?? 14) + 'px' }))
</script>

<style lang="scss" scoped>
.device-status-panel { width: 100%; height: 100%; padding: 8px; }
.panel-title { text-align: center; color: #fff; font-size: 14px; margin-bottom: 8px; }
</style>
