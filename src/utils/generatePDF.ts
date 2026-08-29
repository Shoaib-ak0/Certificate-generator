import { PDFDocument } from 'pdf-lib'
import { captureCertificateCanvas } from './captureCertificateCanvas'

export async function generateCertificatePDF(
  element: HTMLElement,
  fileName = 'certificate.pdf',
) {
  const canvas = await captureCertificateCanvas(element, 2)
  const imageData = canvas.toDataURL('image/png')
  const response = await fetch(imageData)
  const bytes = new Uint8Array(await response.arrayBuffer())

  const pdfDoc = await PDFDocument.create()
  const page = pdfDoc.addPage([canvas.width, canvas.height])
  const image = await pdfDoc.embedPng(bytes)

  const scale = Math.min(
    page.getWidth() / image.width,
    page.getHeight() / image.height,
  )

  const x = (page.getWidth() - image.width * scale) / 2
  const y = (page.getHeight() - image.height * scale) / 2

  page.drawImage(image, {
    x,
    y,
    width: image.width * scale,
    height: image.height * scale,
  })

  const pdfBytes = await pdfDoc.save()
  const pdfArray = new Uint8Array(pdfBytes.length)
  pdfArray.set(pdfBytes)
  const blob = new Blob([pdfArray], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
