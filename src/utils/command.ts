import type { EditorComponent } from '@/types'
import { useEditorStore } from '@/stores/editor'

export class AddComponentCommand {
  private store = useEditorStore()
  private comp: EditorComponent

  constructor(comp: EditorComponent) { this.comp = comp }

  execute() {
    this.store.addComponent(this.comp)
    this.store.selectComponent(this.comp.id)
  }

  undo() {
    this.store.removeComponent(this.comp.id)
  }

  redo() { this.execute() }
}

export class RemoveComponentCommand {
  private store = useEditorStore()
  private comp: EditorComponent
  private prevSelected: string | null = null

  constructor(comp: EditorComponent) { this.comp = comp }

  execute() {
    this.prevSelected = this.store.selectedId
    this.store.removeComponent(this.comp.id)
  }

  undo() {
    this.store.addComponent(this.comp)
    if (this.prevSelected) this.store.selectComponent(this.prevSelected)
  }

  redo() { this.execute() }
}

export class TransformCommand {
  private store = useEditorStore()
  private id: string
  private prev: { x: number; y: number; w: number; h: number; rotation: number }
  private next: { x: number; y: number; w: number; h: number; rotation: number }

  constructor(
    id: string,
    prev: { x: number; y: number; w: number; h: number; rotation: number },
    next: { x: number; y: number; w: number; h: number; rotation: number }
  ) {
    this.id = id
    this.prev = { ...prev }
    this.next = { ...next }
  }

  execute() { this.store.updateComponent(this.id, this.next) }
  undo() { this.store.updateComponent(this.id, this.prev) }
  redo() { this.execute() }
}

export class UpdatePropsCommand {
  private store = useEditorStore()
  private id: string
  private prevProps: Record<string, any>
  private nextProps: Record<string, any>

  constructor(id: string, prev: Record<string, any>, next: Record<string, any>) {
    this.id = id; this.prevProps = { ...prev }; this.nextProps = { ...next }
  }

  execute() {
    const comp = this.store.components.find(c => c.id === this.id)
    if (comp) comp.lowcode.props = { ...this.nextProps }
  }

  undo() {
    const comp = this.store.components.find(c => c.id === this.id)
    if (comp) comp.lowcode.props = { ...this.prevProps }
  }

  redo() { this.execute() }
}

export class MacroCommand {
  private commands: { execute(): void; undo(): void; redo(): void }[]

  constructor(cmds: { execute(): void; undo(): void; redo(): void }[]) {
    this.commands = cmds
  }

  execute() { this.commands.forEach(c => c.execute()) }
  undo() { [...this.commands].reverse().forEach(c => c.undo()) }
  redo() { this.execute() }
}
