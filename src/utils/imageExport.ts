import html2canvas from 'html2canvas'
import { saveAs } from 'file-saver'

export async function exportImage(element: HTMLElement, filename: string = '大屏预览') {
  const canvas = await html2canvas(element, {
    backgroundColor: '#0a0d1a',
    scale: 2,
    useCORS: true
  })
  canvas.toBlob((blob) => {
    if (blob) saveAs(blob, `${filename}.png`)
  })
}
