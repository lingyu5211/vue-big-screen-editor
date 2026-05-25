import mitt from 'mitt'

type Events = Record<string, any>
const emitter = mitt<Events>()

export function useEventBus() {
  return {
    on: emitter.on.bind(emitter),
    off: emitter.off.bind(emitter),
    emit: emitter.emit.bind(emitter),
    all: emitter.all
  }
}
