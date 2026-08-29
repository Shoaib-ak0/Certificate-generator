export type CertificateTemplateId = 'classic' | 'modern' | 'elegant'

export interface CertificateData {
  recipientName: string
  courseTitle: string
  organization: string
  date: string
  certificateId: string
  instructorName: string
}

export type CertificateErrors = Partial<Record<keyof CertificateData, string>>
