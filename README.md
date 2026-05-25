# 🏗️ Vue Big Screen Editor

基于 **Vue 3 + TypeScript + ECharts** 的低代码大屏可视化编辑器。拖拽搭建、实时预览、30+ 内置组件，适用于智慧楼宇、园区、工厂等场景的数据大屏快速构建。

## ✨ 特性

- **拖拽搭建** — 从物料面板拖拽组件到画布，自由布局
- **30+ 内置组件** — 图表（柱状图、折线图、饼图、雷达图等）、楼宇监控、数据展示、装饰元素
- **三维护配置** — 样式（外观）、事件（交互）、低代码（数据源）独立编辑
- **实时样式调整** — 字号、颜色、透明度、边框、阴影等即时生效
- **画布操作** — 缩放、平移、网格吸附、适配屏幕
- **撤销/重做** — 完整的操作历史支持
- **预览模式** — 一键全屏预览
- **多数据源** — 支持静态数据、API 接口、WebSocket 实时推送

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 🖥️ 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 (Composition API) |
| 语言 | TypeScript |
| 构建 | Vite |
| 图表 | ECharts 5 |
| UI 组件 | Element Plus |
| 状态管理 | Pinia |
| 拖拽缩放 | panzoom + es-drager |

## 📂 项目结构

```
src/
├── components/
│   ├── editor/        # 编辑器核心（画布、属性面板、物料面板）
│   └── widgets/       # 可视化组件（图表、楼宇、装饰、数据展示）
├── composables/       # 组合式函数（useCanvas、useChart、useDragger 等）
├── stores/            # Pinia 状态管理（editor、history）
├── types/             # TypeScript 类型定义
├── utils/             # 工具函数、Command 模式
└── views/             # 页面（Editor、Preview）
```

## 📸 截图

> 待补充

## 📄 License

[Apache License 2.0](LICENSE)
