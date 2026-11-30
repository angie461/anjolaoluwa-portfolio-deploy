import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, CalendarDays, Check, ChevronDown, ChevronRight, Mail, MessageCircle, Menu, X } from 'lucide-react'
import { siteConfig } from './data/siteConfig'
import { contentRepository } from './data/contentRepository'
import { MediaGallery } from './components/MediaGallery'
import { SocialIcon } from './components/SocialIcon'
import { ContactForm } from './components/ContactForm'
import { BookingEmbed } from './components/BookingEmbed'
import { TestimonialCard } from './components/TestimonialCard'
import { SiteFooter } from './components/SiteFooter'
import { processSteps, type Project } from './data/content'
import { getCaseStudy } from './data/caseStudies'
import { getPost } from './data/blog'
import { CaseStudiesIndex, CaseStudyArticle } from './components/CaseStudyPage'
import { BlogArticleContent, BlogIndexContent } from './components/BlogPages'
import { CertificationsSection } from './components/CertificationsSection'
import { getPortfolioSamples } from './data/portfolioSamples'
import { getServiceFaqs } from './seo/seo'

const navItems = [['Home', '/'], ['About', '/about'], ['Portfolio', '/portfolio'], ['Case Studies', '/case-studies'], ['Blog', '/blog'], ['Testimonials', '/testimonials'], ['Contact', '/contact']]
// In the mobile menu the services list starts expanded (the parent remounts this via `key` each time the
// menu opens); the arrow collapses it. On desktop it stays a hover dropdown.
const isMobileNav = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
// The first render must match the prerendered HTML (which can't know the screen size), so it starts closed.
let navHydrated = false
export function ServicesNavMenu({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(() => navHydrated && isMobileNav())
  useEffect(() => { navHydrated = true }, [])
  const close = () => { if (!isMobileNav()) setOpen(false); onNavigate?.() }
  return <div className={`services-nav ${open ? 'services-nav-open' : ''}`}><a href="/services" onClick={onNavigate}>Services</a><button type="button" className="services-nav-toggle" aria-label={open ? 'Hide services' : 'Show services'} aria-expanded={open} onClick={() => setOpen(!open)}><ChevronDown size={16} /></button><div className="services-dropdown">{contentRepository.getServices().map(service => <a href={`/services/${service.slug}`} key={service.slug} onClick={close}>{service.title}<ArrowUpRight size={13} /></a>)}</div></div>
}

export function PageShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false)
useEffect(() => {
if (!window.location.hash) return
const target = document.querySelector(window.location.hash) as HTMLElement | null
if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }))
}, [])
  return <main id="page-top" className="site-shell route-shell"><header className="topbar"><nav className="nav-wrap" aria-label="Main navigation"><a className="brand" href="/"><img src="/logo.jpg" alt="Anjolaoluwa Adekola logo" /><span>{siteConfig.name}</span></a><div className={`nav-links ${menu ? 'nav-links-open' : ''}`}>{navItems.slice(0, 2).map(([name, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{name}</a>)}<ServicesNavMenu key={menu ? 'menu-open' : 'menu-closed'} onNavigate={() => setMenu(false)} /><a href="/#process" onClick={() => setMenu(false)}>Process</a>{navItems.slice(2).map(([name, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{name}</a>)}</div><a className="button button-small nav-cta" href="/contact" onClick={() => setMenu(false)}><span className="nav-cta-full">Let’s Work Together</span><span className="nav-cta-short">Let’s Talk</span> <ArrowUpRight size={16} /></a><button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button></nav></header><div className="route-content">{children}</div><SiteFooter topId="page-top" /></main>
}

function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy: string }) {
  return <motion.div className="route-intro section-wrap" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="route-lead">{copy}</p></motion.div>
}

function ContactCta({ title = 'Have a project in mind?', href = '/contact' }: { title?: string; href?: string }) {
  return <section className="route-cta"><div className="section-wrap"><div><p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p><h2>{title}</h2></div><a className="button" href={href}>Start a conversation <ArrowUpRight size={17} /></a></div></section>
}

export function AboutPage() {
  const services = contentRepository.getServices()
  return <><PageIntro eyebrow="ABOUT ANJOLAOLUWA" title={<>Marketing meets <em>systems thinking.</em></>} copy="I help businesses improve the way they attract, serve and retain customers by bringing digital marketing and technology together." /><section className="section-wrap about-detail"><div className="about-photo"><img src="/profile.jpg" alt={`Portrait of ${siteConfig.name}, ${siteConfig.jobTitle}`} loading="lazy" /></div><div><p className="eyebrow">MY APPROACH</p><h2>Understand the work. <em>Make it work better.</em></h2><p>I work across digital marketing, CRM, automation, integrations and web experiences. My process starts with listening: understanding how your business works, where people get stuck and what a useful improvement would look like.</p><p>Then I shape a practical solution, connect the right tools and pay attention to the experience for both your team and your customers. The goal is thoughtful technology that supports real business needs.</p><h3>Areas of focus</h3><div className="expertise-strip">{services.map(s => <a key={s.slug} href={`/services/${s.slug}`}>{s.title}<ArrowUpRight size={13} /></a>)}</div><p className="about-values"><Check size={16} /> Clear communication <Check size={16} /> Careful execution <Check size={16} /> Practical outcomes</p></div></section><CertificationsSection /><ContactCta title="Let’s make your systems work harder." /></>
}

export function ServicesPage({ slug }: { slug?: string }) {
  const services = contentRepository.getServices()
  if (!slug) return <><PageIntro eyebrow="SERVICES" title={<>Practical solutions for <em>connected growth.</em></>} copy="Explore focused services across CRM, automation, integrations, email, web and digital operations." /><section className="section-wrap route-card-grid">{services.map((service, i) => { const Icon = service.icon; return <motion.a className="route-card" href={`/services/${service.slug}`} key={service.slug} whileHover={{ y: -5 }}><span className="route-card-index">0{i + 1}</span><Icon className="route-card-icon" size={25} /><h2>{service.title}</h2><p>{service.description}</p><span className="inline-link">Explore service <ArrowUpRight size={15} /></span></motion.a> })}</section><ContactCta /></>
  const service = contentRepository.getService(slug)
  if (!service) return <NotFound />
  const sampleGroups = getPortfolioSamples(slug)
  const serviceVideos = sampleGroups.flatMap(group => group.items.filter(item => item.kind === 'video'))
  const Icon = service.icon
  const serviceTestimonials = contentRepository.getTestimonials(slug)
  return <><PageIntro eyebrow={`SERVICE  /  ${service.title.toUpperCase()}`} title={<>{service.title.split(' ').slice(0, -1).join(' ')} <em>{service.title.split(' ').slice(-1)}</em></>} copy={service.intro} /><section className="section-wrap service-detail"><div className="service-detail-hero"><span><Icon size={42} /></span><div><p className="eyebrow">A SYSTEM THAT SUPPORTS YOUR BUSINESS</p><h2>Less friction.<br /><em>More room to grow.</em></h2></div></div><div className="detail-columns"><article><p className="eyebrow">PROBLEMS I HELP SOLVE</p><ul className="check-list">{service.problems.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul></article><article><p className="eyebrow">WHAT I OFFER</p><ul className="check-list">{service.offers.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul></article></div><div className="detail-tools"><p className="eyebrow">TOOLS & PLATFORMS</p><div className="tag-list">{service.tools.map(tool => <span key={tool}>{tool}</span>)}</div></div><div className="process-strip"><p className="eyebrow">A CLEAR PROCESS</p><div>{processSteps.map((step, i) => <article key={step}><span>0{i + 1}</span><h3>{step}</h3></article>)}</div></div>{sampleGroups.length > 0 && <div className="service-samples"><div className="sample-heading"><p className="eyebrow">SELECTED WORK</p><h2>Real samples from <em>{service.title}.</em></h2><p>Images show supplied work samples; captions describe the visible platform or content without asserting performance outcomes.</p></div>{serviceVideos.length > 0 && <div className="service-video-section"><p className="eyebrow">VIDEO WALKTHROUGHS</p><MediaGallery title={`${service.title} video demonstrations`} items={serviceVideos} /></div>}{sampleGroups.map(group => <SampleGroupCard key={`${group.service}-${group.category}`} group={group} items={group.items.filter(item => item.kind !== 'video')} />)}</div>}<div className="service-testimonials"><p className="eyebrow">CLIENT EXPERIENCES</p>{serviceTestimonials.length ? serviceTestimonials.map((item, i) => <TestimonialCard key={`${item.name}-${i}`} item={item} />) : <p className="route-note">More client feedback for this service is on the <a className="inline-link" href="/testimonials">testimonials page</a>.</p>}</div><ServiceFaqs faqs={getServiceFaqs(service)} /></section><ContactCta title={`Let’s talk about ${service.title.toLowerCase()}.`} href={`/contact?service=${slug}`} /></>
}

// Questions and answers come from src/seo/seo.ts, which also publishes them as FAQPage structured data.
function ServiceFaqs({ faqs }: { faqs: ReturnType<typeof getServiceFaqs> }) {
  return <div className="service-faqs"><p className="eyebrow">QUESTIONS</p><h2>Frequently asked <em>questions.</em></h2><div className="faq-list">{faqs.map(faq => <article className="faq-item" key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></article>)}</div></div>
}

function SampleGroupCard({ group, items = group.items, headingLevel = 3 }: { group: ReturnType<typeof getPortfolioSamples>[number]; items?: ReturnType<typeof getPortfolioSamples>[number]['items']; headingLevel?: 2 | 3 }) {
  if (!items.length) return null
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return <motion.article className="sample-group" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: .38 }}><div className="sample-group-head"><div><p className="eyebrow">{group.category.toUpperCase()}</p><Heading>{group.title}</Heading><p>{group.description}</p></div></div><MediaGallery title={`${group.title} gallery`} items={items} /></motion.article>
}

export function PortfolioPage({ slug, projectSlug }: { slug?: string; projectSlug?: string }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const services = contentRepository.getServices()
  const allSamples = getPortfolioSamples()
  const visibleSamples = activeCategory === 'all' ? allSamples : allSamples.filter(group => group.service === activeCategory)
  if (!slug) return <><PageIntro eyebrow="PORTFOLIO" title={<>Selected work & <em>capabilities.</em></>} copy="Browse real screenshots and video walkthroughs by service. These are supplied work samples, with no client results or performance claims added." /><div className="section-wrap portfolio-browser"><div className="portfolio-filters" role="group" aria-label="Filter portfolio samples"><button type="button" aria-pressed={activeCategory === 'all'} className={activeCategory === 'all' ? 'filter-active' : ''} onClick={() => setActiveCategory('all')}>All samples</button>{services.map(service => <button type="button" key={service.slug} aria-pressed={activeCategory === service.slug} className={activeCategory === service.slug ? 'filter-active' : ''} onClick={() => setActiveCategory(service.slug)}>{service.title}</button>)}</div>{visibleSamples.length ? <div className="sample-groups">{visibleSamples.flatMap(group => group.items.filter(item => item.kind === 'video')).length > 0 && <div className="service-video-section"><p className="eyebrow">VIDEO WALKTHROUGHS</p><MediaGallery title="Portfolio video demonstrations" items={visibleSamples.flatMap(group => group.items.filter(item => item.kind === 'video'))} /></div>}{visibleSamples.map(group => <SampleGroupCard key={`${group.service}-${group.category}`} group={group} items={group.items.filter(item => item.kind !== 'video')} headingLevel={2} />)}</div> : <div className="media-empty"><span>NO SAMPLES IN THIS CATEGORY YET</span><p>New portfolio items will appear here when samples are added.</p></div>}</div><ContactCta /></>
  const service = contentRepository.getService(slug)
  if (!service) return <NotFound />
  const projects = contentRepository.getProjects(slug)
  if (projectSlug) {
    const project = contentRepository.getProject(slug, projectSlug)
    return project ? <CaseStudy project={project} related={projects.filter(p => p.slug !== projectSlug)} /> : <NotFound />
  }
  const sampleGroups = getPortfolioSamples(slug)
  return <><PageIntro eyebrow={`PORTFOLIO / ${service.title.toUpperCase()}`} title={<>Project samples in <em>{service.title}.</em></>} copy="Browse the supplied screenshots and recordings for this service." /><section className="section-wrap category-projects">{sampleGroups.length ? <>{sampleGroups.flatMap(group => group.items.filter(item => item.kind === 'video')).length > 0 && <div className="service-video-section"><p className="eyebrow">VIDEO WALKTHROUGHS</p><MediaGallery title={`${service.title} video demonstrations`} items={sampleGroups.flatMap(group => group.items.filter(item => item.kind === 'video'))} /></div>}{sampleGroups.map(group => <SampleGroupCard key={`${group.service}-${group.category}`} group={group} items={group.items.filter(item => item.kind !== 'video')} headingLevel={2} />)}</> : <div className="media-empty"><span>NO SAMPLES IN THIS CATEGORY YET</span><p>New work samples will appear here when they are available.</p></div>}</section><ContactCta /></>
}

function CaseStudy({ project, related }: { project: Project; related: Project[] }) {
  const service = contentRepository.getService(project.service)
  const mediaItems = [...project.images.map((src, i) => ({ src, alt: `${project.title} project image ${i + 1}`, kind: /\.(mp4|webm|ogg)$/i.test(src) ? 'video' as const : 'image' as const })), ...(project.video ? [{ src: project.video, alt: `${project.title} demonstration video`, kind: 'video' as const }] : [])]
  return <><div className="case-hero section-wrap"><a className="back-link" href={`/portfolio/${project.service}`}><ArrowLeft size={15} /> {service?.title}</a><p className="eyebrow">CASE STUDY · {project.category}</p><h1>{project.title}</h1><p className="route-lead">{project.overview}</p><p className="placeholder-pill">EDITABLE PROJECT PLACEHOLDER</p></div><section className="section-wrap case-content"><MediaGallery title={`${project.title} media gallery`} items={mediaItems} /><div className="case-grid"><article><p className="eyebrow">PROJECT OVERVIEW</p><h2>Context and approach</h2><p>{project.overview}</p><p><strong>Client / industry:</strong> {project.client || 'Add client name or industry where permitted.'}</p></article><article><p className="eyebrow">THE CHALLENGE</p><p>{project.challenge}</p><p className="eyebrow">THE SOLUTION</p><p>{project.solution}</p></article></div><div className="detail-tools"><p className="eyebrow">TOOLS & TECHNOLOGIES</p><div className="tag-list">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div></div>{project.outcomes?.length ? <div className="case-outcomes"><p className="eyebrow">VERIFIED OUTCOMES</p>{project.outcomes.map(item => <p key={item}>{item}</p>)}</div> : <p className="route-note">Add only client-approved, verified outcomes here.</p>}{related.length > 0 && <div className="related-list"><p className="eyebrow">RELATED PROJECTS</p>{related.map(item => <a href={`/portfolio/${item.service}/${item.slug}`} key={item.slug}>{item.title}<ArrowRight size={15} /></a>)}</div>}</section><ContactCta title="Have a similar challenge? Let’s talk." /></>
}

const noSubscribe = () => () => {}
export function ContactPage() {
  // ?service=... is read in the browser only; the prerendered HTML (built without a query) starts empty,
  // then React re-renders with the URL's value right after hydration.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => '')
  const initialService = new URLSearchParams(search).get('service') || ''
  const serviceChoice = contentRepository.getServices().find(service => service.slug === initialService)?.title || ''
  return <><PageIntro eyebrow="CONTACT" title={<>Have a project in mind? <em>Let’s make it happen.</em></>} copy="Share a little about what you are building or improving. I’ll be glad to understand the challenge and explore the next step." /><section className="section-wrap contact-page-grid"><div className="contact-page-aside"><p className="eyebrow">DIRECT CONTACT</p><a href={`mailto:${siteConfig.email}`}><Mail size={17} /> {siteConfig.email}<ArrowUpRight size={15} /></a><a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp · +234 705 728 9672<ArrowUpRight size={15} /></a>{siteConfig.bookingUrl && <a href="#book"><CalendarDays size={17} /> Book a call<ArrowUpRight size={15} /></a>}<a href={siteConfig.upwork} target="_blank" rel="noreferrer"><Briefcase size={17} /> Hire me on Upwork<ArrowUpRight size={15} /></a><a href={siteConfig.instagram} target="_blank" rel="noreferrer"><SocialIcon network="instagram" size={17} /> @anjolaoluwa_blessing<ArrowUpRight size={15} /></a><a href={siteConfig.facebook} target="_blank" rel="noreferrer"><SocialIcon network="facebook" size={17} /> Facebook<ArrowUpRight size={15} /></a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer"><SocialIcon network="linkedin" size={17} /> LinkedIn<ArrowUpRight size={15} /></a></div><ContactForm key={serviceChoice} className="route-form" headingLevel={2} initialService={serviceChoice} submitLabel="Submit enquiry" /></section><BookingEmbed /></>
}

export function TestimonialsPage() {
  const testimonials = contentRepository.getTestimonials()
  return <><PageIntro eyebrow="TESTIMONIALS" title={<>Client experiences, <em>in their words.</em></>} copy="A video review and verified feedback from Upwork clients, quoted exactly as they wrote it." /><section className="section-wrap testimonial-library">{testimonials.length ? testimonials.map((item, index) => <TestimonialCard key={`${item.youtube || item.proof || item.name}-${index}`} item={item} />) : <div className="media-empty"><span>NO CLIENT FEEDBACK ADDED</span><p>Client reviews will appear here.</p></div>}</section><ContactCta /></>
}

export function CaseStudiesIndexPage() {
 return <><PageIntro eyebrow="CASE STUDIES" title={<>Projects, <em>explained end to end.</em></>} copy="In-depth stories behind selected work: the challenge, the strategy, the decisions and what each project was designed to achieve." /><CaseStudiesIndex /><ContactCta title="Have a similar challenge? Let’s talk." /></>
}

export function CaseStudyDetailPage({ slug }: { slug: string }) {
 const study = getCaseStudy(slug)
 if (!study) return <NotFound />
 return <><CaseStudyArticle study={study} /><ContactCta title="Have a similar challenge? Let’s talk." /></>
}

export function BlogIndexPage() {
 return <><PageIntro eyebrow="BLOG" title={<>Notes on systems, <em>marketing & automation.</em></>} copy="Practical thinking on CRM, automation, integrations and digital marketing — written from real project work." /><section className="section-wrap blog-index"><BlogIndexContent /></section><ContactCta /></>
}

export function BlogArticlePage({ slug }: { slug: string }) {
 const post = getPost(slug)
 if (!post) return <NotFound />
 return <><BlogArticleContent slug={slug} /></>
}

export function NotFound() { return <><PageIntro eyebrow="PAGE NOT FOUND" title={<>Let’s get you <em>back on track.</em></>} copy="That page may have moved. Explore the services or portfolio, or get in touch." /><div className="section-wrap not-found-links"><a className="button" href="/">Back home <ArrowLeft size={16} /></a><a className="inline-link" href="/portfolio">Explore portfolio <ChevronRight size={16} /></a></div></> }
