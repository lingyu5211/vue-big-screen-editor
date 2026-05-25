<template>
  <div class="toolbar">
    <div class="toolbar-left">
      <el-button-group>
        <el-button size="small" :disabled="!store.history.canUndo" @click="store.history.undo()">
          <el-icon><RefreshLeft /></el-icon> 撤销
        </el-button>
        <el-button size="small" :disabled="!store.history.canRedo" @click="store.history.redo()">
          <el-icon><RefreshRight /></el-icon> 重做
        </el-button>
      </el-button-group>
    </div>

    <div class="toolbar-center">
      <el-input
        v-model="projectName"
        size="small"
        style="width:200px;"
        placeholder="项目名称"
      />
      <span class="canvas-info">{{ store.canvasConfig.width }} × {{ store.canvasConfig.height }}</span>
    </div>

    <div class="toolbar-right">
      <el-button size="small" @click="handlePreview">预览</el-button>
      <el-button size="small" type="primary" @click="handleSave">保存</el-button>
      <el-button size="small" @click="handleExportJSON">导出 JSON</el-button>
      <el-button size="small" @click="handleExportImage">导出图片</el-button>
      <el-button size="small" @click="triggerImport">导入 JSON</el-button>
      <input ref="fileInput" type="file" accept=".json" style="display:none" @change="handleImportJSON" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshLeft, RefreshRight } from '@element-plus/icons-vue'
import { useEditorStore } from '@/stores/editor'
import { exportJSON, importJSON } from '@/utils/schema'
import { exportImage } from '@/utils/imageExport'
import { ElMessage } from 'element-plus'

const store = useEditorStore()
const projectName = ref('智慧云厦-大屏项目')
const fileInput = ref<HTMLInputElement | null>(null)

function handlePreview() {
  sessionStorage.setItem('preview-project', JSON.stringify({
    name: projectName.value,
    canvasConfig: store.canvasConfig,
    components: store.components
  }))
  window.open('/preview/preview', '_blank')
}

async function handleSave() {
  const project = {
    name: projectName.value,
    canvasConfig: store.canvasConfig,
    components: store.components
  }
  localStorage.setItem('current-project', JSON.stringify(project))
  try {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project)
    })
    if (res.ok) {
      ElMessage.success('保存成功')
    } else {
      throw new Error('Save failed')
    }
  } catch {
    ElMessage.warning('后端未连接，已保存到本地')
  }
}

function handleExportJSON() {
  exportJSON({
    name: projectName.value,
    canvasConfig: store.canvasConfig,
    components: store.components
  })
  ElMessage.success('导出成功')
}

async function handleExportImage() {
  const canvas = document.querySelector('.canvas-surface') as HTMLElement
  if (canvas) {
    await exportImage(canvas, projectName.value)
    ElMessage.success('导出成功')
  }
}

function triggerImport() { fileInput.value?.click() }

async function handleImportJSON(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  try {
    const project = await importJSON(file)
    projectName.value = project.name
    store.canvasConfig = project.canvasConfig
    store.setComponents(project.components)
    store.history.clear()
    ElMessage.success('导入成功')
  } catch (err: any) {
    ElMessage.error(err.message)
  }
  (e.target as HTMLInputElement).value = ''
}
</script>

<style lang="scss" scoped>
.toolbar {
  height: 50px; background: #1a1f3a; border-bottom: 1px solid #2a2f4a;
  display: flex; align-items: center; justify-content: space-between; padding: 0 16px;
  flex-shrink: 0;
}
.toolbar-left, .toolbar-center, .toolbar-right { display: flex; align-items: center; gap: 8px; }
.toolbar-center { gap: 16px; }
.canvas-info { color: #8892a4; font-size: 12px; white-space: nowrap; }
</style>
