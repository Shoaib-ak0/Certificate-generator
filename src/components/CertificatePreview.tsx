import type { CertificateData, CertificateTemplateId } from '../types/certificate'

interface CertificatePreviewProps {
  data: CertificateData
  templateId: CertificateTemplateId
}

function formatDate(dateValue: string) {
  if (!dateValue) return 'September 15, 2026'

  const date = new Date(`${dateValue}T12:00:00`)
  if (Number.isNaN(date.getTime())) return dateValue

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function CertificateShell({
  children,
  variant,
}: {
  children: React.ReactNode
  variant: CertificateTemplateId
}) {
  const shellClass = `certificate-card certificate-${variant}`

  return <div className={shellClass}>{children}</div>
}

function ClassicTemplate({ data }: { data: CertificateData }) {
  const formattedDate = formatDate(data.date)

  return (
    <CertificateShell variant="classic">
      <div className="classic-certificate">
        <div className="certificate-ribbon">CERTIFICATE</div>
        <div className="certificate-border">
          <div className="classic-header">This is to certify that</div>
          <div className="classic-recipient">{data.recipientName || 'Recipient Name'}</div>
          <div className="classic-course">has successfully completed</div>
          <div className="classic-course-title">{data.courseTitle || 'Course / Achievement Title'}</div>
          <div className="classic-org">Presented by {data.organization || 'Organization Name'}</div>
          <div className="classic-meta-row">
            <div>
              <span className="meta-label">Date</span>
              <div>{formattedDate}</div>
            </div>
            {data.certificateId && (
              <div>
                <span className="meta-label">Certificate ID</span>
                <div>{data.certificateId}</div>
              </div>
            )}
          </div>
          <div className="classic-signature-row">
            {data.instructorName && (
              <div className="signature-block">
                <div className="signature-line" />
                <span>{data.instructorName}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </CertificateShell>
  )
}

function ModernTemplate({ data }: { data: CertificateData }) {
  const formattedDate = formatDate(data.date)

  return (
    <CertificateShell variant="modern">
      <div className="modern-certificate">
        <div className="modern-badge">Certified Achievement</div>
        <div className="modern-eyebrow">Certificate of Completion</div>
        <h3>{data.recipientName || 'Recipient Name'}</h3>
        <div className="modern-course">{data.courseTitle || 'Course / Achievement Title'}</div>
        <p>
          has completed a professional program with <strong>{data.organization || 'Organization Name'}</strong>
        </p>
        <div className="modern-meta">
          <div>
            <span>Date</span>
            <strong>{formattedDate}</strong>
          </div>
          {data.certificateId && (
            <div>
              <span>ID</span>
              <strong>{data.certificateId}</strong>
            </div>
          )}
        </div>
        {data.instructorName && (
          <div className="modern-signature">
            <span className="signature-line" />
            <strong>{data.instructorName}</strong>
          </div>
        )}
      </div>
    </CertificateShell>
  )
}

function ElegantTemplate({ data }: { data: CertificateData }) {
  const formattedDate = formatDate(data.date)

  return (
    <CertificateShell variant="elegant">
      <div className="elegant-certificate">
        <div className="elegant-corner corner-left" />
        <div className="elegant-corner corner-right" />
        <div className="elegant-header">Certificate of Achievement</div>
        <div className="elegant-subhead">Presented to</div>
        <h3>{data.recipientName || 'Recipient Name'}</h3>
        <div className="elegant-course">{data.courseTitle || 'Course / Achievement Title'}</div>
        <div className="elegant-organization">{data.organization || 'Organization Name'}</div>
        <div className="elegant-meta">
          <span>{formattedDate}</span>
          {data.certificateId && <span>{data.certificateId}</span>}
        </div>
        <div className="elegant-signature-row">
          {data.instructorName && (
            <div className="signature-block">
              <div className="signature-line" />
              <span>{data.instructorName}</span>
            </div>
          )}
        </div>
      </div>
    </CertificateShell>
  )
}

export function CertificatePreview({ data, templateId }: CertificatePreviewProps) {
  const renderTemplate = () => {
    switch (templateId) {
      case 'classic':
        return <ClassicTemplate data={data} />
      case 'modern':
        return <ModernTemplate data={data} />
      case 'elegant':
        return <ElegantTemplate data={data} />
      default:
        return <ClassicTemplate data={data} />
    }
  }

  return <div className="preview-frame">{renderTemplate()}</div>
}
