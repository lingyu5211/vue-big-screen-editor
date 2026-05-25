import { saveAs } from 'file-saver'
import type { Project } from '@/types'

export function exportJSON(project: Project, filename?: string) {
  const json = JSON.stringify(project, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  saveAs(blob, `${filename ?? project.name}.json`)
}

export function importJSON(file: File): Promise<Project> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const project = JSON.parse(e.target?.result as string) as Project
        resolve(project)
      } catch {
        reject(new Error('JSON 解析失败'))
      }
    }
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsText(file)
  })
}
