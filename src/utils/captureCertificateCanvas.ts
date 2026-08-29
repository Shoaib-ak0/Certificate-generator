import html2canvas from 'html2canvas'

export async function captureCertificateCanvas(
  element: HTMLElement,
  scale = 2,
) {
  const canvas = await html2canvas(element, {
    backgroundColor: '#ffffff',
    scale,
    useCORS: true,
    logging: false,
    width: element.offsetWidth,
    height: element.offsetHeight,
  })

  return canvas
}
