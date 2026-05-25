import { Router, Request, Response } from 'express'
import pool from '../db'

const router = Router()

router.get('/', async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT id, name, created_at, updated_at FROM projects ORDER BY updated_at DESC')
    res.json(rows)
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [req.params.id]) as any[]
    if (!rows.length) return res.status(404).json({ error: '未找到' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, canvas_config, components } = req.body
    const [result] = await pool.query(
      'INSERT INTO projects (name, canvas_config, components) VALUES (?, ?, ?)',
      [name, JSON.stringify(canvas_config), JSON.stringify(components)]
    ) as any
    res.json({ id: result.insertId })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { name, canvas_config, components } = req.body
    await pool.query(
      'UPDATE projects SET name=?, canvas_config=?, components=? WHERE id=?',
      [name, JSON.stringify(canvas_config), JSON.stringify(components), req.params.id]
    )
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await pool.query('DELETE FROM projects WHERE id = ?', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
