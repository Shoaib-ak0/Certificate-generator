import type { CertificateTemplateId } from '../types/certificate'

interface TemplateSelectorProps {
  selectedTemplate: CertificateTemplateId
  onSelect: (template: CertificateTemplateId) => void
}

const templates: Array<{
  id: CertificateTemplateId
  label: string
  description: string
}> = [
  { id: 'classic', label: 'Classic', description: 'Traditional and formal' },
  { id: 'modern', label: 'Modern', description: 'Clean and minimal' },
  { id: 'elegant', label: 'Elegant', description: 'Premium and refined' },
]

export function TemplateSelector({ selectedTemplate, onSelect }: TemplateSelectorProps) {
  return (
    <div className="selector-panel">
      <div className="section-header">
        <h2>Choose a template</h2>
      </div>

      <div className="template-grid">
        {templates.map((template) => (
          <button
            key={template.id}
            type="button"
            className={`template-option ${selectedTemplate === template.id ? 'selected' : ''}`}
            onClick={() => onSelect(template.id)}
            aria-pressed={selectedTemplate === template.id}
          >
            <span className="template-name">{template.label}</span>
            <span className="template-description">{template.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
