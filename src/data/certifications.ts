// Professional certifications. Entries render only when `verified` is true.
//
// The two Udemy entries below were confirmed against the certificate images the
// owner supplied on 2026-12-01 (saved in public/certificates/): name, issuer,
// issue date, certificate number and certificate URL all read directly from the
// images. Do not set verified: true on any other entry until its details have
// been confirmed the same way.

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
    name: 'Meta Advertising for Real Estate & Copywriting with ChatGPT',
    issuer: 'Udemy',
    dateIssued: 'November 26, 2026',
    credentialId: 'UC-c62a5a73-8d7b-4a0e-b7cc-3825016f8cbb',
    verifyUrl: 'https://ude.my/UC-c62a5a73-8d7b-4a0e-b7cc-3825016f8cbb',
    badgeImage: '/certificates/meta-advertising-real-estate.jpg',
    description: 'A 15-hour Udemy certificate of completion covering Meta advertising for real estate and ad copywriting with ChatGPT.',
    verified: true,
  },
  {
    name: 'n8n Automation: Build AI Agents, APIs & No-Code Workflows',
    issuer: 'Udemy',
    dateIssued: 'November 26, 2026',
    credentialId: 'UC-e6f2d56a-d379-4896-86c7-15317ee95399',
    verifyUrl: 'https://ude.my/UC-e6f2d56a-d379-4896-86c7-15317ee95399',
    badgeImage: '/certificates/n8n-automation-ai-agents.jpg',
    description: 'A 9-hour Udemy certificate of completion on building AI agents, API connections and no-code workflows in n8n.',
    verified: true,
  },
  // Unverified: details below were read from earlier screenshots and have not
  // been confirmed against a certificate image or a working verify link
  // (the Coursera verify URL returned a 404 when checked on 2026-12-01).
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
