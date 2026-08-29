import type { ChangeEvent } from 'react'
import type { CertificateData, CertificateErrors } from '../types/certificate'

interface CertificateFormProps {
  formData: CertificateData
  errors: CertificateErrors
  onChange: (field: keyof CertificateData, value: string) => void
  onBlur: (field: keyof CertificateData) => void
}

const fields: Array<{
  key: keyof CertificateData
  label: string
  type?: 'text' | 'date'
  placeholder?: string
  required?: boolean
}> = [
  { key: 'recipientName', label: 'Recipient name', placeholder: 'Shoaib Akhtar', required: true },
  { key: 'courseTitle', label: 'Course / achievement title', placeholder: 'Full Stack Web Development', required: true },
  { key: 'organization', label: 'Organization', placeholder: 'Open Learning Academy', required: true },
  { key: 'date', label: 'Certificate date', type: 'date', required: true },
  { key: 'certificateId', label: 'Certificate ID (optional)', placeholder: 'CERT-2026-1048' },
  { key: 'instructorName', label: 'Instructor / signatory (optional)', placeholder: 'Dr. Aisha Rahman' },
]

export function CertificateForm({ formData, errors, onChange, onBlur }: CertificateFormProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>, field: keyof CertificateData) => {
    onChange(field, event.target.value)
  }

  return (
    <div className="form-panel">
      <div className="section-header">
        <h2>Certificate details</h2>
      </div>

      <div className="form-grid">
        {fields.map((field) => {
          const value = formData[field.key]
          const error = errors[field.key]

          return (
            <label className="field" key={field.key}>
              <span className="field-label">
                {field.label}
                {field.required && <span className="required-mark">*</span>}
              </span>
              <input
                type={field.type ?? 'text'}
                value={value}
                onChange={(event) => handleChange(event, field.key)}
                onBlur={() => onBlur(field.key)}
                placeholder={field.placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${field.key}-error` : undefined}
              />
              {error && (
                <span id={`${field.key}-error`} className="field-error">
                  {error}
                </span>
              )}
            </label>
          )
        })}
      </div>
    </div>
  )
}
