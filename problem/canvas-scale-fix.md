# 画布缩放与显示问题修复

## 日期
2026-05-25

## 问题描述

在大屏编辑界面中：
1. 画布实际显示大小与可放置区域大小不一致
2. 缩放到一定程度后无法继续缩放，大小被固定
3. 画布不能正确适配屏幕

## 根本原因分析

### 1. 两套 transform 互相冲突

`canvasStyle` 行内样式设置了 `transform: scale(1)`，而 `panzoom` 库也在管理同一个 `.canvas-surface` 元素的 `transform`。两者互相覆盖，导致缩放行为不可预测。

**涉及文件：** `src/stores/editor.ts` — `canvasStyle` 计算属性

### 2. CSS 居中与 panzoom 不兼容

CSS 使用 `transform: translate(-50%, -50%)` 居中画布，但 panzoom 接管 `transform` 后会覆盖这个居中属性，导致画布偏移到错误位置。

**涉及文件：** `src/components/editor/Canvas.vue` — `.canvas-surface` 样式

### 3. 两个 scale 值不同步

- `store.canvasConfig.scale`：被 `canvasStyle` 使用，但从未被更新
- `useCanvas` 中的 `scale` ref：由 panzoom 事件更新，但不同步到 store

缩放按钮操作 panzoom 的 scale，但 store 的 scale 永远是初始值 1。

**涉及文件：** `src/stores/editor.ts`、`src/composables/useCanvas.ts`

### 4. fitScreen 硬编码

`fitScreen()` 始终缩放到 0.6（60%），不根据实际屏幕尺寸和画布尺寸计算合适的缩放比例。在 1920×1080 屏幕上可能合适，在小屏幕上过大，在 4K 屏幕上过小。

**涉及文件：** `src/composables/useCanvas.ts`

### 5. 缩放步长过大

每次缩放 ±0.2（20%），步长太粗糙，用户体验差。

**涉及文件：** `src/composables/useCanvas.ts`

## 解决方案

### 修改 1：canvasStyle 移除 transform

**文件：** `src/stores/editor.ts`

从 `canvasStyle` 计算属性中移除 `transform: scale(...)` 和 `transformOrigin: 'top left'`。panzoom 库全权管理 `.canvas-surface` 的 transform。

### 修改 2：画布居中改用 flexbox

**文件：** `src/components/editor/Canvas.vue`

将居中方式从 CSS transform 改为 flexbox：
```css
/* 之前：transform 居中，与 panzoom 冲突 */
.canvas-area { position: relative; overflow: hidden; }
.canvas-surface { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }

/* 之后：flexbox 居中，不影响 panzoom */
.canvas-area { display: flex; align-items: center; justify-content: center; overflow: hidden; }
.canvas-surface { flex-shrink: 0; position: relative; }
```

同时修复拖放坐标计算，改用 canvas 元素自身的 `getBoundingClientRect()`（已包含 panzoom 变换后的实际位置），替代容器元素的 rect。

### 修改 3：同步 scale 到 store + 优化 fitScreen

**文件：** `src/composables/useCanvas.ts`

- panzoom zoom 事件回调中同步 `store.canvasConfig.scale = s`
- panzoom pan 事件回调中同步偏移量
- `fitScreen()` 根据容器和画布实际尺寸动态计算：
  ```typescript
  const padding = 0.85
  const sx = (containerW * padding) / canvasW
  const sy = (containerH * padding) / canvasH
  const s = Math.min(sx, sy, 1)
  ```
- 缩放步长从 0.2 减小为 0.1
- `zoomIn/zoomOut` 添加边界保护（min 0.2, max 3）
- 初始化时自动调用 `fitScreen()` 适配屏幕

## 验证方式

1. 打开编辑器，画布应居中显示且自动适配屏幕大小
2. 点击 + 按钮逐步放大，放大到 300% 时停止
3. 点击 - 按钮逐步缩小，缩小到 20% 时停止
4. 点击"适配"按钮，画布应回到适配屏幕的大小
5. 从物料面板拖拽组件到画布，组件应放置在鼠标位置附近
