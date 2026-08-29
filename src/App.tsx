import { useMemo, useRef, useState } from 'react'
import './App.css'
import { CertificateForm } from './components/CertificateForm'
import { CertificatePreview } from './components/CertificatePreview'
import { DownloadButtons } from './components/DownloadButtons'
import { TemplateSelector } from './components/TemplateSelector'
import type { CertificateData, CertificateErrors, CertificateTemplateId } from './types/certificate'
import { generateCertificatePDF } from './utils/generatePDF'
import { generateCertificatePNG } from './utils/generatePNG'

const defaultCertificate: CertificateData = {
  recipientName: 'Shoaib Akhtar',
  courseTitle: 'Full Stack Web Development',
  organization: 'Open Learning Academy',
  date: '2026-09-15',
  certificateId: 'CERT-2026-1048',
  instructorName: 'Dr. Aisha Rahman',
}

const requiredFields: Array<keyof CertificateData> = [
  'recipientName',
  'courseTitle',
  'organization',
  'date',
]

function validateCertificate(data: CertificateData): CertificateErrors {
  const nextErrors: CertificateErrors = {}

  requiredFields.forEach((field) => {
    if (!data[field]?.trim()) {
      nextErrors[field] = 'This field is required.'
    }
  })

  return nextErrors
}

function App() {
  const previewRef = useRef<HTMLDivElement | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<CertificateTemplateId>('classic')
  const [formData, setFormData] = useState<CertificateData>(defaultCertificate)
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isGenerating, setIsGenerating] = useState(false)

  const errors = useMemo(() => validateCertificate(formData), [formData])

  const updateField = (field: keyof CertificateData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  const handleBlur = (field: keyof CertificateData) => {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  const visibleErrors = useMemo(() => {
    const nextErrors: CertificateErrors = {}

    requiredFields.forEach((field) => {
      if ((touched[field] || formData[field]) && errors[field]) {
        nextErrors[field] = errors[field]
      }
    })

    return nextErrors
  }, [errors, formData, touched])

  const handleDownloadPNG = async () => {
    const hasRequiredIssues = requiredFields.some((field) => !formData[field]?.trim())
    if (previewRef.current && !isGenerating && !hasRequiredIssues) {
      setIsGenerating(true)
      try {
        await generateCertificatePNG(previewRef.current, `${formData.recipientName || 'certificate'}.png`)
      } finally {
        setIsGenerating(false)
      }
    }
  }

  const handleDownloadPDF = async () => {
    const hasRequiredIssues = requiredFields.some((field) => !formData[field]?.trim())
    if (previewRef.current && !isGenerating && !hasRequiredIssues) {
      setIsGenerating(true)
      try {
        await generateCertificatePDF(previewRef.current, `${formData.recipientName || 'certificate'}.pdf`)
      } finally {
        setIsGenerating(false)
      }
    }
  }

  const hasRequiredIssues = requiredFields.some((field) => !formData[field]?.trim())

  return (
    <div className="page-shell">
      <header className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Professional certificate maker</p>
          <h1>Create Professional Certificates in Seconds</h1>
          <p className="hero-subtitle">
            Enter the details, choose a polished template, preview the result instantly,
            and download a ready-to-use certificate as PNG or PDF.
          </p>
          <a className="hero-cta" href="#generator">
            Create Certificate
          </a>
        </div>
      </header>

      <main id="generator" className="generator-layout">
        <section className="left-panel">
          <CertificateForm
            formData={formData}
            errors={visibleErrors}
            onChange={updateField}
            onBlur={handleBlur}
          />
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelect={setSelectedTemplate}
          />
        </section>

        <section className="right-panel">
          <div className="preview-header">
            <div>
              <p className="preview-kicker">Live preview</p>
              <h2>Certificate preview</h2>
            </div>
            <DownloadButtons
              isGenerating={isGenerating || hasRequiredIssues}
              onDownloadPNG={handleDownloadPNG}
              onDownloadPDF={handleDownloadPDF}
            />
          </div>

          <div className="preview-stage">
            <div ref={previewRef} className="certificate-export-area">
              <CertificatePreview data={formData} templateId={selectedTemplate} />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
