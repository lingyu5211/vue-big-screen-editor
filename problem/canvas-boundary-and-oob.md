# 画布边界不明显 & 组件越界无提示

## 日期
2026-05-25

## 问题描述

1. 画布（1920×1080）与周围编辑器背景颜色过于接近（`#0a0d1a` vs `#050816`），导致边界难以辨认
2. 组件被拖拽到画布外部后，不显示也不会有任何提示，前台使用人员无法感知组件"丢失"

## 根本原因

| 问题 | 原因 |
|------|------|
| 边界不可见 | `.canvas-surface` 背景 `#0a0d1a` 与 `.canvas-area` 背景 `#050816` 色差极小（几乎都是深黑蓝），人眼无法分辨边界 |
| 越界无提示 | 没有任何机制检测组件是否超出了画布的可视范围（x<0, y<0, x+w>1920, y+h>1080） |

## 解决方案

### 1. 画布边界可视化

**文件：** `src/components/editor/Canvas.vue`

- `.canvas-area` 背景改为棋盘格纹理（checkerboard pattern），形成明显对比
- `.canvas-surface` 添加 2px 半透明蓝色边框（`rgba(79, 195, 247, 0.5)`）
- 添加双层 `box-shadow`：外层光晕 + 内层阴影，增强立体感和边界辨识度
- 右下角显示画布尺寸标签 `1920 × 1080`

### 2. 越界检测与警告

**文件：** `src/components/editor/Canvas.vue`

- 新增 `outOfBoundsCount` 计算属性：统计所有越界组件数量
- 新增 `outOfBoundsList` 计算属性：收集越界组件名称
- 缩放控制栏旁显示红色脉动警告徽章：`越界 N`
- 鼠标悬停徽章显示越界组件名称列表

**文件：** `src/components/editor/DraggerWrapper.vue`

- 新增 `canvasW` / `canvasH` props（从 Canvas 传入画布尺寸）
- 新增 `outOfBounds` 计算属性：判断组件是否超出画布边界
- 越界且未选中时：显示红色虚线轮廓 + 右上角红色 `!` 徽章
- 越界且选中时：轮廓变为红色实线

### 越界判定逻辑

```typescript
function isOutOfBounds(c: EditorComponent, cw: number, ch: number): boolean {
  return c.x < 0 || c.y < 0 || c.x + c.w > cw || c.y + c.h > ch
}
```

## 效果

| 场景 | 视觉反馈 |
|------|----------|
| 正常组件 | 无额外标识 |
| 组件超出边界（未选中） | 红色虚线外框 + 右上角红色 `!` 图标 |
| 组件超出边界（已选中） | 红色实线外框 + 拖拽手柄可见 |
| 画布边界 | 蓝色半透明边框 + 棋盘格背景对比 |
| 存在越界组件 | 底部缩放栏旁脉动红色徽章 `越界 N` |
