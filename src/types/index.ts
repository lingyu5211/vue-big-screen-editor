// 物料配置的三维度
export interface WidgetStyle {
  opacity: number
  background: string
  border: string
  borderRadius: number
  boxShadow: string
  fontColor: string
  fontSize: number
}

export interface WidgetEvents {
  click?: string
  dataChange?: string
  resize?: string
}

export interface LowcodeConfig {
  props: Record<string, any>
  dataSource: 'static' | 'websocket' | 'api'
  apiConfig?: { url: string; interval?: number }
  wsTopic?: string
  staticData?: any
}

// 画布上的物料实例
export interface EditorComponent {
  id: string
  type: string
  name: string
  group?: string
  x: number
  y: number
  w: number
  h: number
  rotation: number
  style: WidgetStyle
  events: WidgetEvents
  lowcode: LowcodeConfig
  zIndex: number
}

// 物料注册表项
export interface WidgetMeta {
  type: string
  name: string
  category: 'chart' | 'building' | 'decorator' | 'data-display'
  icon: string
  defaultW: number
  defaultH: number
  defaultProps: Record<string, any>
}

// 画布配置
export interface CanvasConfig {
  width: number
  height: number
  background: string
  gridSize: number
  snapToGrid: boolean
  showGrid: boolean
  scale: number
}

// 项目
export interface Project {
  id?: number
  name: string
  canvasConfig: CanvasConfig
  components: EditorComponent[]
  createdAt?: string
  updatedAt?: string
}

// 模板
export interface Template {
  id?: number
  name: string
  category: string
  thumbnail: string
  config: Project
  createdAt?: string
}

// Command 模式接口
export interface Command {
  execute(): void
  undo(): void
  redo(): void
}

// WebSocket 消息
export interface WSMessage {
  topic: string
  data: any
  timestamp: number
}
