<template>
  <div class="project-list-page">
    <div class="list-header">
      <h1>智慧云厦 - 大屏项目</h1>
      <el-button type="primary" @click="$router.push('/editor/new')">新建项目</el-button>
    </div>

    <div class="project-grid" v-loading="loading">
      <div class="project-card new-card" @click="$router.push('/editor/new')">
        <el-icon :size="40"><Plus /></el-icon>
        <span>新建空白项目</span>
      </div>

      <div v-for="p in projects" :key="p.id" class="project-card" @click="$router.push(`/editor/${p.id}`)">
        <div class="card-preview" :style="{ background: getBackground(p) }"></div>
        <div class="card-info">
          <div class="card-name">{{ p.name }}</div>
          <div class="card-time">{{ formatDate(p.updated_at) }}</div>
        </div>
        <div class="card-actions">
          <el-button size="small" text @click.stop="handleDelete(p)">删除</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from 'axios'

const projects = ref<any[]>([])
const loading = ref(false)

async function loadProjects() {
  loading.value = true
  try {
    const { data } = await axios.get('/api/projects')
    projects.value = data
  } catch {
    const raw = localStorage.getItem('current-project')
    if (raw) {
      const p = JSON.parse(raw)
      projects.value = [{ id: 'local', name: p.name, updated_at: new Date().toISOString() }]
    }
  }
  loading.value = false
}

async function handleDelete(p: any) {
  try {
    await ElMessageBox.confirm('确认删除该项目？', '提示', { type: 'warning' })
  } catch { return }
  try {
    await axios.delete(`/api/projects/${p.id}`)
    projects.value = projects.value.filter(x => x.id !== p.id)
    ElMessage.success('已删除')
  } catch {
    projects.value = projects.value.filter(x => x.id !== p.id)
    localStorage.removeItem('current-project')
    ElMessage.success('已删除')
  }
}

function getBackground(p: any): string {
  try {
    const config = typeof p.canvas_config === 'string' ? JSON.parse(p.canvas_config) : p.canvas_config
    return config?.background ?? '#0a0d1a'
  } catch { return '#0a0d1a' }
}

function formatDate(d: string): string {
  return d ? new Date(d).toLocaleString('zh-CN') : ''
}

onMounted(loadProjects)
</script>

<style lang="scss" scoped>
.project-list-page { min-height: 100vh; background: #0f1325; color: #fff; padding: 24px; }
.list-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.list-header h1 { font-size: 24px; }
.project-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.project-card {
  background: #1a1f3a; border-radius: 8px; border: 1px solid #2a2f4a;
  overflow: hidden; cursor: pointer; transition: all 0.2s;
  &:hover { border-color: #4fc3f7; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(79,195,247,0.15); }
}
.new-card {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  height: 200px; color: #5a6070; gap: 12px; border-style: dashed;
  &:hover { color: #4fc3f7; }
}
.card-preview { height: 140px; }
.card-info { padding: 10px 12px; }
.card-name { font-size: 14px; font-weight: bold; }
.card-time { font-size: 11px; color: #5a6070; margin-top: 4px; }
.card-actions { padding: 0 12px 10px; display: flex; justify-content: flex-end; }
</style>
