import express from 'express'
import cors from 'cors'
import http from 'http'
import { WebSocketServer, WebSocket } from 'ws'
import projectsRouter from './routes/projects'
import templatesRouter from './routes/templates'

const app = express()
const server = http.createServer(app)

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use('/api/projects', projectsRouter)
app.use('/api/templates', templatesRouter)

const wss = new WebSocketServer({ server, path: '/ws' })
const clients = new Set<WebSocket>()

wss.on('connection', (ws: WebSocket) => {
  clients.add(ws)

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw.toString())
      if (msg.type === 'ping') {
        ws.send(JSON.stringify({ type: 'pong' }))
        return
      }
      clients.forEach(client => {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            topic: msg.topic,
            data: msg.data,
            timestamp: Date.now()
          }))
        }
      })
    } catch { /* ignore */ }
  })

  ws.on('close', () => clients.delete(ws))
  ws.on('error', () => clients.delete(ws))
})

const PORT = 3001
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`WebSocket on ws://localhost:${PORT}/ws`)
})
