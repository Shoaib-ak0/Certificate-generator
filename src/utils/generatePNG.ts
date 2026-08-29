import { captureCertificateCanvas } from './captureCertificateCanvas'

export async function generateCertificatePNG(
  element: HTMLElement,
  fileName = 'certificate.png',
) {
  const canvas = await captureCertificateCanvas(element, 2)

  const link = document.createElement('a')
  link.download = fileName
  link.href = canvas.toDataURL('image/png')
  document.body.appendChild(link)
  link.click()
  link.remove()
}
