interface DownloadButtonsProps {
  isGenerating: boolean
  onDownloadPNG: () => void
  onDownloadPDF: () => void
}

export function DownloadButtons({ isGenerating, onDownloadPNG, onDownloadPDF }: DownloadButtonsProps) {
  return (
    <div className="download-row">
      <button
        type="button"
        className="primary-button"
        onClick={onDownloadPNG}
        disabled={isGenerating}
      >
        {isGenerating ? 'Preparing PNG...' : 'Download PNG'}
      </button>
      <button
        type="button"
        className="secondary-button"
        onClick={onDownloadPDF}
        disabled={isGenerating}
      >
        {isGenerating ? 'Preparing PDF...' : 'Download PDF'}
      </button>
    </div>
  )
}
