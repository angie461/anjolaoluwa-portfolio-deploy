import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { getCaseStudies, type CaseStudy } from '../data/caseStudies'
import { MediaGallery } from './MediaGallery'

const appear = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

// One numbered section of the case study. Every section is optional: a study
// that has no strategy, journey or impact simply renders fewer of these.
function Section({ number, eyebrow, title, children }: { number?: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section
      className="cs-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={appear}
      transition={{ duration: 0.45 }}
    >
      <p className="eyebrow">{number ? `${number} · ${eyebrow}` : eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </motion.section>
  )
}

// Shared card list used by strategy pillars, UX decisions and intended impact.
function CardGrid({ items, className }: { items: { title: string; body: string }[]; className?: string }) {
  return (
    <div className={className ?? 'cs-decisions'}>
      {items.map((item, i) => (
        <article key={item.title}>
          <span>{String(i + 1).padStart(2, '0')}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  )
}

export function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const studies = getCaseStudies()
  const index = studies.findIndex(s => s.slug === study.slug)
  const prev = studies[index - 1]
  const next = studies[index + 1]
  const closing = study.closing ?? { headline: 'Have a business idea that needs a better digital experience?', ctaLabel: 'Let’s build something.' }
  const closingBody = closing.body ?? [`${study.title} shows what careful digital thinking can do for a business. If your idea needs that same clarity, let’s talk.`]

  return (
    <>
      {/* 1. Project hero */}
      <header className="case-hero section-wrap">
        <a className="back-link" href="/portfolio"><ArrowLeft size={15} /> Back to Projects</a>
        <p className="eyebrow">CASE STUDY · {study.category.toUpperCase()}</p>
        <h1>{study.title}</h1>
        <p className="route-lead">{study.headline}</p>
        <p className="cs-hero-desc">{study.description}</p>
        <div className="tag-list">{study.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </header>
      <motion.div className="section-wrap cs-hero-media" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
        <img src={study.heroImage} alt={study.heroImageAlt} loading="eager" />
      </motion.div>

      <div className="section-wrap case-content cs-content">
        {/* 2. Project overview */}
        {study.overview && (
          <Section number="01" eyebrow="PROJECT OVERVIEW" title="What this project is">
            {study.overview.paragraphs.map(para => <p key={para}>{para}</p>)}
            {study.overview.facts && (
              <dl className="cs-facts">
                {study.overview.facts.map(fact => (
                  <div key={fact.label}><dt>{fact.label.toUpperCase()}</dt><dd>{fact.value}</dd></div>
                ))}
              </dl>
            )}
          </Section>
        )}

        {/* 3. Challenge */}
        {study.challenge && (
          <Section number="02" eyebrow="THE CHALLENGE" title="The problem worth solving">
            {study.challenge.intro.map(para => <p key={para}>{para}</p>)}
            {study.challenge.groups && (
              <div className="cs-challenge">
                {study.challenge.groups.map(group => (
                  <article key={group.label}>
                    <span>{group.label}</span>
                    <p>{group.question}</p>
                  </article>
                ))}
              </div>
            )}
            {study.challenge.presentedAs && (
              <blockquote className="cs-pullquote">
                <p>{study.challenge.presentedAs}</p>
              </blockquote>
            )}
          </Section>
        )}

        {/* 4. Strategy */}
        {study.strategy && (
          <Section number="03" eyebrow="THE STRATEGY" title={study.strategy.title ?? 'Three pillars behind the experience'}>
            {study.strategy.intro && <p>{study.strategy.intro}</p>}
            <CardGrid items={study.strategy.pillars} className="cs-pillars" />
          </Section>
        )}

        {/* 5. Solution */}
        {study.solution && (
          <Section number="04" eyebrow="THE SOLUTION" title={study.solution.title}>
            {study.solution.body?.map(para => <p key={para}>{para}</p>)}
            {study.solution.image && (
              <figure className="cs-feature-media">
                <img src={study.solution.image} alt={study.solution.imageAlt || `${study.title} screenshot`} loading="lazy" />
                {study.solution.imageCaption && <figcaption>{study.solution.imageCaption}</figcaption>}
              </figure>
            )}
          </Section>
        )}

        {/* 6. Features and functionality */}
        {study.features && (
          <Section number="05" eyebrow="FEATURES & FUNCTIONALITY" title={study.features.title ?? 'What the experience does'}>
            {study.features.intro && <p>{study.features.intro}</p>}
            <div className="cs-features">
              {study.features.items.map((feature, i) => (
                <article key={feature.title} className={i % 2 === 1 ? 'cs-feature-alt' : ''}>
                  <div>
                    <span className="cs-feature-index">FEATURE {String(i + 1).padStart(2, '0')}</span>
                    <h3>{feature.title}</h3>
                    {feature.body && <p>{feature.body}</p>}
                    {feature.bullets && (
                      <ul className="check-list">
                        {feature.bullets.map(bullet => <li key={bullet}><Check size={16} />{bullet}</li>)}
                      </ul>
                    )}
                    {feature.note && <p className="cs-note">{feature.note}</p>}
                  </div>
                  {feature.image ? (
                    <figure className="cs-feature-media">
                      <img src={feature.image} alt={feature.imageAlt || `${feature.title} screenshot`} loading="lazy" />
                      {feature.imageCaption && <figcaption>{feature.imageCaption}</figcaption>}
                    </figure>
                  ) : feature.placeholder ? (
                    <div className="media-empty"><span>SCREENSHOT PLACEHOLDER</span><p>{feature.placeholder}</p></div>
                  ) : null}
                </article>
              ))}
            </div>
            {study.features.audienceCards && (
              <div className="cs-audiences-wrap">
                {study.features.audienceTitle && <h3 className="cs-subhead">{study.features.audienceTitle}</h3>}
                {study.features.audienceIntro?.map(para => <p key={para}>{para}</p>)}
                <div className="cs-audiences">
                  {study.features.audienceCards.map(card => (
                    <article key={card.title}>
                      <h4>{card.title}</h4>
                      <p className="cs-audience-tagline">{card.tagline}</p>
                      <ul className="check-list">
                        {card.bullets.map(bullet => <li key={bullet}><Check size={16} />{bullet}</li>)}
                      </ul>
                    </article>
                  ))}
                </div>
                {study.features.audienceNote && <p className="cs-note">{study.features.audienceNote}</p>}
              </div>
            )}
          </Section>
        )}

        {/* 7. UX and design decisions */}
        {study.uxDecisions && (
          <Section number="06" eyebrow={study.uxDecisions.eyebrow ?? 'UX & DESIGN DECISIONS'} title={study.uxDecisions.title ?? 'Deliberate choices, explained'}>
            {study.uxDecisions.intro && <p>{study.uxDecisions.intro}</p>}
            <CardGrid items={study.uxDecisions.items} />
          </Section>
        )}

        {/* 8. User journey */}
        {study.journey && (
          <Section number="07" eyebrow="USER JOURNEY" title={study.journey.title ?? 'How a visitor moves through it'}>
            {study.journey.intro && <p>{study.journey.intro}</p>}
            <ol className="cs-journey">
              {study.journey.steps.map((step, i) => (
                <li key={step.title}>
                  <span>STEP {String(i + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  {step.body && <p>{step.body}</p>}
                  {step.options && <div className="cs-journey-options">{step.options.map(option => <span key={option}>{option}</span>)}</div>}
                </li>
              ))}
            </ol>
            {study.journey.path && <p className="cs-journey-path">{study.journey.path}</p>}
            {study.journey.note && <p className="cs-note">{study.journey.note}</p>}
          </Section>
        )}

        {/* 9. Screenshots and visual demonstrations */}
        {study.gallery && study.gallery.items.length > 0 && (
          <Section number="08" eyebrow="SCREENSHOTS" title={study.gallery.title ?? 'Screenshots and visual demonstrations'}>
            {study.gallery.intro && <p>{study.gallery.intro}</p>}
            <div className="cs-gallery">
              <MediaGallery title={`${study.title} screenshots`} items={study.gallery.items.map(item => ({ src: item.src, alt: item.alt }))} />
            </div>
          </Section>
        )}

        {/* 10. Results and value created */}
        {study.intendedImpact && (
          <Section number="09" eyebrow={study.intendedImpact.eyebrow ?? 'RESULTS & VALUE CREATED'} title={study.intendedImpact.title ?? 'What the experience enables'}>
            {study.intendedImpact.intro && <p>{study.intendedImpact.intro}</p>}
            {study.intendedImpact.note && <p className="route-note">{study.intendedImpact.note}</p>}
            <CardGrid items={study.intendedImpact.items} />
            {study.intendedImpact.summary && <p className="cs-note">{study.intendedImpact.summary}</p>}
          </Section>
        )}

        {/* 11. Closing CTA */}
        <section className="route-cta cs-closing">
          <div className="section-wrap">
            <div>
              <p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p>
              <h2>{closing.headline}</h2>
              {closingBody.map(para => <p key={para}>{para}</p>)}
            </div>
            <div className="cs-closing-actions">
              <a className="button" href={closing.href ?? '/contact'}>{closing.ctaLabel} <ArrowUpRight size={17} /></a>
              {siteConfig.bookingUrl && (
                <a className="inline-link" href="/contact#book"><CalendarDays size={16} /> Book a discovery call <ArrowUpRight size={15} /></a>
              )}
            </div>
          </div>
        </section>

        {/* 12. Previous / next project */}
        {(prev || next) && (
          <nav className="cs-prevnext" aria-label="More case studies">
            {prev ? <a href={`/case-studies/${prev.slug}`}><ArrowLeft size={15} /> {prev.title}</a> : <span />}
            <a className="cs-all" href="/case-studies">All case studies</a>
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
