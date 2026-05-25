import { Router, Request, Response } from 'express'
import pool from '../db'

const router = Router()

router.get('/', async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT id, name, category, thumbnail, created_at FROM templates ORDER BY created_at DESC')
    res.json(rows)
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT * FROM templates WHERE id = ?', [req.params.id]) as any[]
    if (!rows.length) return res.status(404).json({ error: '未找到' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, category, thumbnail, config } = req.body
    const [result] = await pool.query(
      'INSERT INTO templates (name, category, thumbnail, config) VALUES (?, ?, ?, ?)',
      [name, category, thumbnail ?? '', JSON.stringify(config)]
    ) as any
    res.json({ id: result.insertId })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { name, category, thumbnail, config } = req.body
    await pool.query(
      'UPDATE templates SET name=?, category=?, thumbnail=?, config=? WHERE id=?',
      [name, category, thumbnail ?? '', JSON.stringify(config), req.params.id]
    )
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await pool.query('DELETE FROM templates WHERE id = ?', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
