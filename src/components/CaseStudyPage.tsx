import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { getCaseStudies, type CaseStudy } from '../data/caseStudies'
import { MediaGallery } from './MediaGallery'

const appear = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section
      className="cs-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={appear}
      transition={{ duration: 0.45 }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </motion.section>
  )
}

export function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const studies = getCaseStudies()
  const index = studies.findIndex(s => s.slug === study.slug)
  const prev = studies[index - 1]
  const next = studies[index + 1]
  return (
    <>
      <div className="case-hero section-wrap">
        <a className="back-link" href="/portfolio"><ArrowLeft size={15} /> Back to Projects</a>
        <p className="eyebrow">CASE STUDY · {study.category.toUpperCase()}</p>
        <h1>{study.title}</h1>
        <p className="route-lead">{study.headline}</p>
        <div className="tag-list">{study.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="section-wrap cs-hero-media">
        <img src={study.heroImage} alt={study.heroImageAlt} loading="eager" />
      </div>
      <div className="section-wrap case-content cs-content">
        <Section eyebrow="OVERVIEW" title="What this project is about">
          {study.overview?.map((para, i) => <p key={i}>{para}</p>)}
          {study.intro && <p className="route-lead">{study.intro}</p>}
          {study.facts && (
            <dl className="cs-facts">
              {study.facts.map(fact => (
                <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
              ))}
            </dl>
          )}
        </Section>

        {study.audiences && (
          <Section eyebrow="WHO IT SERVES" title="Designed around real people">
            <div className="cs-cards">
              {study.audiences.map(audience => (
                <article key={audience.title}><h3>{audience.title}</h3><p>{audience.body}</p></article>
              ))}
            </div>
            {study.coreConcept && <p className="cs-concept"><strong>Core concept:</strong> {study.coreConcept}</p>}
            {study.objective && <p className="cs-concept"><strong>Objective:</strong> {study.objective}</p>}
          </Section>
        )}

        {(study.challengeIntro || study.challengeQuestions || study.challengeBody) && (
          <Section eyebrow="THE CHALLENGE" title={study.challengeHeadline || 'The challenge'}>
            {study.challengeIntro && <p>{study.challengeIntro}</p>}
            {study.challengeQuestions && (
              <ul className="check-list">
                {study.challengeQuestions.map(q => <li key={q}><Check size={16} />{q}</li>)}
              </ul>
            )}
            {study.challengeBody && <p>{study.challengeBody}</p>}
          </Section>
        )}

        {study.strategy && (
          <Section eyebrow="STRATEGY" title="Three pillars guided every decision">
            <div className="cs-pillars">
              {study.strategy.map((pillar, i) => (
                <article key={pillar.title}><span>0{i + 1}</span><h3>{pillar.title}</h3><p>{pillar.body}</p></article>
              ))}
            </div>
          </Section>
        )}

        {study.features && (
          <Section eyebrow="THE SOLUTION" title="Features that move visitors forward">
            {study.solutionIntro && <p>{study.solutionIntro}</p>}
            <div className="cs-features">
              {study.features.map((feature, i) => (
                <article key={feature.title} className={i % 2 === 1 ? 'cs-feature-alt' : ''}>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                    {feature.bullets && (
                      <ul className="check-list">
                        {feature.bullets.map(b => <li key={b}><Check size={16} />{b}</li>)}
                      </ul>
                    )}
                  </div>
                  {feature.image ? (
                    <img src={feature.image} alt={feature.imageAlt || `${feature.title} screenshot`} loading="lazy" />
                  ) : feature.placeholder ? (
                    <div className="media-empty"><span>SCREENSHOT PLACEHOLDER</span><p>{feature.placeholder}</p></div>
                  ) : null}
                </article>
              ))}
            </div>
          </Section>
        )}

        {study.uxDecisions && (
          <Section eyebrow="UX DECISIONS" title="Deliberate choices, explained">
            <div className="cs-decisions">
              {study.uxDecisions.map((decision, i) => (
                <article key={decision.title}><span>0{i + 1}</span><h3>{decision.title}</h3><p>{decision.body}</p></article>
              ))}
            </div>
          </Section>
        )}

        {study.journey && (
          <Section eyebrow="USER JOURNEY" title="Four steps from curious to informed">
            <ol className="cs-journey">
              {study.journey.map((step, i) => (
                <li key={step.title}><span>Step {i + 1}</span><h3>{step.title}</h3><p>{step.body}</p></li>
              ))}
            </ol>
          </Section>
        )}

        {study.intendedResults && (
          <div className="case-outcomes">
            <p className="eyebrow">INTENDED OUTCOMES</p>
            <p className="route-note">These are design goals for the concept — not measured results.</p>
            {study.intendedResults.map(item => (
              <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>
            ))}
          </div>
        )}

        {(study.closingHeadline || study.closingBody) && (
          <section className="route-cta cs-closing">
            <div className="section-wrap">
              <div>
                <p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p>
                <h2>{study.closingHeadline || 'Have a business idea that needs a better digital experience?'}</h2>
                {study.closingBody && <p>{study.closingBody}</p>}
              </div>
              <div className="cs-closing-actions">
                <a className="button" href="/contact">{study.closingCtaLabel || 'Let’s build something.'} <ArrowUpRight size={17} /></a>
                {siteConfig.bookingUrl && (
                  <a className="inline-link" href="/contact#book"><CalendarDays size={16} /> Book a discovery call <ArrowUpRight size={15} /></a>
                )}
              </div>
            </div>
          </section>
        )}

        {(prev || next) && (
          <nav className="cs-prevnext" aria-label="More case studies">
            {prev ? <a href={`/case-studies/${prev.slug}`}><ArrowLeft size={15} /> {prev.title}</a> : <span />}
            {next ? <a href={`/case-studies/${next.slug}`}>{next.title} <ArrowRight size={15} /></a> : <span />}
          </nav>
        )}
      </div>
    </>
  )
}

export function CaseStudiesIndex() {
  const studies = getCaseStudies()
  return (
    <div className="section-wrap">
      <div className="route-card-grid">
        {studies.map((study, i) => (
          <motion.a
            className="route-card"
            href={`/case-studies/${study.slug}`}
            key={study.slug}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={appear}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <span className="route-card-index">0{i + 1}</span>
            <p className="eyebrow">{study.category.toUpperCase()}</p>
            <h2>{study.title}</h2>
            <p>{study.headline}</p>
            <span className="inline-link">Read case study <ArrowUpRight size={15} /></span>
          </motion.a>
        ))}
      </div>
      <div className="cs-index-gallery">
        <MediaGallery title="Case study imagery" items={studies.map(s => ({ src: s.heroImage, alt: s.heroImageAlt }))} />
      </div>
    </div>
  )
}
