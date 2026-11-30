// Professional certifications. Entries render only when `verified` is true —
// details below are partly legible from screenshots and await the owner
// re-sending the certificate images. Do not set verified: true until the
// name, issuer, date and credential ID/URL are confirmed against the image.

export type Certification = {
  name: string
  issuer: string
  dateIssued: string
  expiry?: string
  credentialId?: string
  verifyUrl?: string
  badgeImage?: string
  description: string
  verified: boolean
}

export const certifications: Certification[] = [
  {
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google · Coursera',
    dateIssued: 'August 2024',
    credentialId: 'ZS6SRWZTRSP8E',
    verifyUrl: 'https://coursera.org/verify/professional-cert/ZS6SRWZTRSP8E',
    description: 'Eight-course professional certificate covering data cleaning, analysis, visualization and R — an 180-hour program.',
    verified: false,
  },
  {
    name: 'n8n Quick Start',
    issuer: 'Coursera Project Network',
    dateIssued: 'July 2026',
    verifyUrl: 'https://coursera.org/verify/6G49HO94D5UJ',
    description: 'Guided project on building workflow automations with n8n (5 modules, 2.5 hours).',
    verified: false,
  },
]

export const getVerifiedCertifications = () => certifications.filter(cert => cert.verified)
