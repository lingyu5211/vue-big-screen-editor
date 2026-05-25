import { ref, computed } from 'vue'
import type { Command } from '@/types'

const undoStack = ref<Command[]>([])
const redoStack = ref<Command[]>([])

export const useHistoryStore = () => {
  const canUndo = computed(() => undoStack.value.length > 0)
  const canRedo = computed(() => redoStack.value.length > 0)

  function execute(cmd: Command) {
    cmd.execute()
    undoStack.value.push(cmd)
    redoStack.value = []
  }

  function undo() {
    const cmd = undoStack.value.pop()
    if (cmd) {
      cmd.undo()
      redoStack.value.push(cmd)
    }
  }

  function redo() {
    const cmd = redoStack.value.pop()
    if (cmd) {
      cmd.redo()
      undoStack.value.push(cmd)
    }
  }

  function clear() {
    undoStack.value = []
    redoStack.value = []
  }

  return { canUndo, canRedo, execute, undo, redo, clear }
}
