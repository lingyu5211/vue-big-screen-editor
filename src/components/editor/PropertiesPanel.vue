<template>
  <div class="props-panel" v-if="comp">
    <div class="panel-header">
      <span>{{ comp.name }}</span>
      <el-icon class="close-btn" @click="store.selectComponent(null)"><Close /></el-icon>
    </div>

    <el-tabs v-model="activeTab" class="props-tabs">
      <!-- 样式维度 -->
      <el-tab-pane label="样式" name="style">
        <div class="prop-group">
          <label>不透明度</label>
          <el-slider v-model="comp.style.opacity" :min="0" :max="1" :step="0.1" @change="emitStyle" />
        </div>
        <div class="prop-group">
          <label>背景色</label>
          <el-color-picker v-model="comp.style.background" @change="emitStyle" />
        </div>
        <div class="prop-group">
          <label>边框</label>
          <el-input v-model="comp.style.border" size="small" @change="emitStyle" />
        </div>
        <div class="prop-group">
          <label>圆角</label>
          <el-input-number v-model="comp.style.borderRadius" :min="0" :max="50" size="small" @change="emitStyle" />
        </div>
        <div class="prop-group">
          <label>阴影</label>
          <el-input v-model="comp.style.boxShadow" size="small" @change="emitStyle" />
        </div>
        <div class="prop-group">
          <label>字号</label>
          <el-input-number v-model="comp.style.fontSize" :min="10" :max="100" size="small" @update:model-value="syncFontToProps" @change="emitStyle" />
        </div>
        <div class="prop-group">
          <label>字体颜色</label>
          <el-color-picker v-model="comp.style.fontColor" @update:model-value="syncFontToProps" @change="emitStyle" />
        </div>
      </el-tab-pane>

      <!-- 事件维度 -->
      <el-tab-pane label="事件" name="events">
        <div class="prop-group">
          <label>点击事件 (mitt topic)</label>
          <el-input v-model="comp.events.click" size="small" placeholder="如: chart:select" @change="emitEvents" />
        </div>
        <div class="prop-group">
          <label>数据变更事件</label>
          <el-input v-model="comp.events.dataChange" size="small" placeholder="如: data:update" @change="emitEvents" />
        </div>
      </el-tab-pane>

      <!-- 低代码维度 -->
      <el-tab-pane label="低代码" name="lowcode">
        <div class="prop-group">
          <label>数据源</label>
          <el-select v-model="comp.lowcode.dataSource" size="small" @change="emitLowcode">
            <el-option label="静态数据" value="static" />
            <el-option label="WebSocket" value="websocket" />
            <el-option label="API接口" value="api" />
          </el-select>
        </div>

        <template v-if="comp.lowcode.dataSource === 'websocket'">
          <div class="prop-group">
            <label>WS Topic</label>
            <el-input v-model="comp.lowcode.wsTopic" size="small" @change="emitLowcode" />
          </div>
        </template>

        <template v-if="comp.lowcode.dataSource === 'api'">
          <div class="prop-group">
            <label>API URL</label>
            <el-input v-model="comp.lowcode.apiConfig!.url" size="small" @change="emitLowcode" />
          </div>
          <div class="prop-group">
            <label>刷新间隔(s)</label>
            <el-input-number v-model="comp.lowcode.apiConfig!.interval" :min="1" :max="3600" size="small" @change="emitLowcode" />
          </div>
        </template>

        <div class="prop-group">
          <label>组件配置 (JSON)</label>
          <el-input
            v-model="propsJson"
            type="textarea"
            :rows="10"
            size="small"
            @blur="onPropsJsonBlur"
          />
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
  <div v-else class="props-panel empty">
    <div class="empty-text">未选中组件</div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Close } from '@element-plus/icons-vue'
import { useEditorStore } from '@/stores/editor'
import { UpdatePropsCommand } from '@/utils/command'

const store = useEditorStore()
const activeTab = ref('style')
const propsJson = ref('{}')

const comp = computed(() => store.selectedComponent)

watch(comp, (c) => {
  if (c) {
    propsJson.value = JSON.stringify(c.lowcode.props, null, 2)
    // Initialize apiConfig if dataSource is 'api' but apiConfig is undefined
    if (c.lowcode.dataSource === 'api' && !c.lowcode.apiConfig) {
      store.updateComponent(c.id, {
        lowcode: {
          ...c.lowcode,
          apiConfig: { url: '', interval: 5 }
        }
      })
    }
  }
}, { immediate: true })

function syncFontToProps() {
  if (!comp.value) return
  store.updateComponent(comp.value.id, {
    lowcode: {
      ...comp.value.lowcode,
      props: {
        ...comp.value.lowcode.props,
        fontSize: comp.value.style.fontSize,
        color: comp.value.style.fontColor,
      }
    }
  })
}

function emitStyle() {
  if (!comp.value) return
  store.updateComponent(comp.value.id, { style: { ...comp.value.style } })
}

function emitEvents() {
  if (!comp.value) return
  store.updateComponent(comp.value.id, { events: { ...comp.value.events } })
}

function emitLowcode() {
  if (!comp.value) return
  const lowcode = { ...comp.value.lowcode }
  // Ensure apiConfig exists when dataSource switches to 'api'
  if (lowcode.dataSource === 'api' && !lowcode.apiConfig) {
    lowcode.apiConfig = { url: '', interval: 5 }
  }
  store.updateComponent(comp.value.id, { lowcode })
}

function onPropsJsonBlur() {
  if (!comp.value) return
  try {
    const parsed = JSON.parse(propsJson.value)
    const prev = { ...comp.value.lowcode.props }
    const cmd = new UpdatePropsCommand(comp.value.id, prev, parsed)
    store.history.execute(cmd)
    propsJson.value = JSON.stringify(parsed, null, 2)
  } catch { /* JSON parse error — ignore, don't update */ }
}
</script>

<style lang="scss" scoped>
.props-panel {
  width: 320px; flex-shrink: 0; background: #1a1f3a;
  border-left: 1px solid #2a2f4a; color: #cfd4e0; overflow-y: auto;
  &.empty { display: flex; align-items: center; justify-content: center; }
}
.empty-text { color: #5a6070; font-size: 14px; }
.panel-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 16px; border-bottom: 1px solid #2a2f4a; font-weight: bold;
}
.close-btn { cursor: pointer; &:hover { color: #4fc3f7; } }
.props-tabs { padding: 8px; }
.prop-group {
  margin-bottom: 12px;
  label { display: block; font-size: 12px; margin-bottom: 4px; color: #8892a4; }
}
</style>
