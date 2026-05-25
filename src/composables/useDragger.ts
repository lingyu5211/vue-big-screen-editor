import { useEditorStore } from '@/stores/editor'
import { TransformCommand, RemoveComponentCommand } from '@/utils/command'
import type { EditorComponent } from '@/types'

export function useDragger() {
  const store = useEditorStore()

  function onDragEnd(id: string, prev: any, next: any) {
    const cmd = new TransformCommand(id, prev, next)
    store.history.execute(cmd)
  }

  function onResizeEnd(id: string, prev: any, next: any) {
    const cmd = new TransformCommand(id, prev, next)
    store.history.execute(cmd)
  }

  function onRotateEnd(id: string, prev: any, next: any) {
    const cmd = new TransformCommand(id, prev, next)
    store.history.execute(cmd)
  }

  function onDelete(comp: EditorComponent) {
    const cmd = new RemoveComponentCommand(comp)
    store.history.execute(cmd)
  }

  function onSelect(id: string) {
    store.selectComponent(id)
  }

  return { onDragEnd, onResizeEnd, onRotateEnd, onDelete, onSelect }
}
