<template>
  <div class="rank-list">
    <div class="rank-title" :style="titleStyle">{{ title ?? '排名' }}</div>
    <div v-for="(item, i) in list" :key="i" class="rank-item">
      <span class="rank-index" :class="'rank-' + (i + 1)" :style="indexStyle">{{ i + 1 }}</span>
      <span class="rank-name" :style="nameStyle">{{ item.name }}</span>
      <span class="rank-value" :style="valueStyle">{{ item.value }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ title?: string; data?: { name: string; value: number }[]; fontSize?: number; color?: string }>()
const list = computed(() => (props.data ?? [
  { name: 'A栋办公楼', value: 9820 }, { name: 'B栋研发中心', value: 8750 },
  { name: 'C栋实验楼', value: 7620 }, { name: 'D栋综合楼', value: 6540 },
  { name: 'E栋数据机房', value: 5890 }
]).sort((a, b) => b.value - a.value).slice(0, 7))
const fz = computed(() => props.fontSize ?? 14)
const titleStyle = computed(() => ({ color: props.color ?? '#fff', fontSize: fz.value + 'px' }))
const indexStyle = computed(() => ({ width: (fz.value * 1.8) + 'px', height: (fz.value * 1.8) + 'px', lineHeight: (fz.value * 1.8) + 'px', fontSize: (fz.value - 2) + 'px' }))
const nameStyle = computed(() => ({ fontSize: (fz.value - 1) + 'px', color: props.color ? props.color + 'cc' : '#cfd4e0' }))
const valueStyle = computed(() => ({ fontSize: (fz.value - 1) + 'px', color: props.color ?? '#4fc3f7' }))
</script>
<style lang="scss" scoped>
.rank-list { width: 100%; height: 100%; padding: 8px 12px; overflow: hidden; }
.rank-title { text-align: center; margin-bottom: 8px; }
.rank-item { display: flex; align-items: center; padding: 6px 0; border-bottom: 1px solid #1a2540; }
.rank-index { text-align: center; border-radius: 4px; margin-right: 10px; background: #2a2f4a; color: #8892a4; }
.rank-1 { background: #f44336; color: #fff; }
.rank-2 { background: #ff9800; color: #fff; }
.rank-3 { background: #ffc107; color: #333; }
.rank-name { flex: 1; }
.rank-value { font-weight: bold; }
</style>
