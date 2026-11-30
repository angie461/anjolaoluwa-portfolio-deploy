import { motion } from 'framer-motion'
import { ArrowUpRight, Award } from 'lucide-react'
import { getVerifiedCertifications } from '../data/certifications'

const appear = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

// Renders nothing until at least one certification is verified against its
// certificate image. The owner will send the images; then set verified: true.
export function CertificationsSection() {
  const certs = getVerifiedCertifications()
  if (!certs.length) return null
  return (
    <section className="section-wrap certs-section">
      <p className="eyebrow">CERTIFICATIONS</p>
      <h2>Verified <em>credentials.</em></h2>
      <div className="route-card-grid certs-grid">
        {certs.map((cert, i) => (
          <motion.article className="route-card" key={cert.name} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={appear} transition={{ duration: 0.4, delay: i * 0.05 }}>
            <span className="route-card-index">0{i + 1}</span>
            {cert.badgeImage ? <img className="cert-badge" src={cert.badgeImage} alt={`Certificate of completion: ${cert.name}`} loading="lazy" /> : <Award className="route-card-icon" size={25} />}
            <h2>{cert.name}</h2>
            <p>{cert.issuer} · {cert.dateIssued}{cert.expiry ? ` · Expires ${cert.expiry}` : ''}</p>
            {cert.credentialId && <p className="cert-id">Credential ID: {cert.credentialId}</p>}
            <p>{cert.description}</p>
            {cert.verifyUrl && <a className="inline-link" href={cert.verifyUrl} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={15} /></a>}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
