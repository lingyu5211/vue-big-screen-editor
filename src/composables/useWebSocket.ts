import { ref, onUnmounted } from 'vue'
import { useEventBus } from './useEventBus'

export function useWebSocket(url: string = 'ws://localhost:3001/ws') {
  const bus = useEventBus()
  const connected = ref(false)
  let ws: WebSocket | null = null
  let heartbeatTimer: number | null = null
  let reconnectTimer: number | null = null
  let reconnectDelay = 1000
  const maxDelay = 30000
  const heartbeatInterval = 15000

  function startHeartbeat() {
    stopHeartbeat()
    heartbeatTimer = window.setInterval(() => {
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'ping' }))
      }
    }, heartbeatInterval)
  }

  function stopHeartbeat() {
    if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null }
  }

  function connect() {
    if (ws?.readyState === WebSocket.OPEN || ws?.readyState === WebSocket.CONNECTING) return

    try {
      ws = new WebSocket(url)
    } catch {
      scheduleReconnect()
      return
    }

    ws.onopen = () => {
      connected.value = true
      reconnectDelay = 1000
      startHeartbeat()
      bus.emit('ws:connected', null)
    }

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data)
        if (msg.type === 'pong') return
        if (msg.topic) {
          bus.emit(msg.topic, msg.data)
          bus.emit('ws:message', msg)
        }
      } catch { /* ignore parse errors */ }
    }

    ws.onclose = () => {
      connected.value = false
      stopHeartbeat()
      bus.emit('ws:disconnected', null)
      scheduleReconnect()
    }

    ws.onerror = () => {
      ws?.close()
    }

    function scheduleReconnect() {
      if (reconnectTimer) return
      reconnectTimer = window.setTimeout(() => {
        reconnectTimer = null
        reconnectDelay = Math.min(reconnectDelay * 2, maxDelay)
        connect()
      }, reconnectDelay)
    }
  }

  function disconnect() {
    stopHeartbeat()
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null }
    if (ws) { ws.close(); ws = null }
    connected.value = false
  }

  function send(topic: string, data: any) {
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ topic, data, timestamp: Date.now() }))
    }
  }

  onUnmounted(() => disconnect())

  return { connected, connect, disconnect, send }
}
