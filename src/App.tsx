import { useEffect, useState, type ReactNode } from 'react'
import './App.css'
import { motion } from 'framer-motion'
import { siteConfig } from './data/siteConfig'
import { featuredReviews, platforms, services } from './data/content'
import { AboutPage, BlogArticlePage, BlogIndexPage, CaseStudiesIndexPage, CaseStudyDetailPage, ContactPage, NotFound, PageShell, PortfolioPage, ServicesNavMenu, ServicesPage, TestimonialsPage } from './RoutePages'
import { getPortfolioSamples } from './data/portfolioSamples'
import { MediaGallery } from './components/MediaGallery'
import { SocialIcon } from './components/SocialIcon'
import { YouTubeEmbed } from './components/YouTubeEmbed'
import { ContactForm } from './components/ContactForm'
import { TestimonialCard } from './components/TestimonialCard'
import { SiteFooter } from './components/SiteFooter'
import { StatsRow } from './components/StatsRow'
import { ProcessSection } from './components/ProcessSection'
import { siteVideos, youtubeId } from './data/videoLinks'
import { applyHeadTags, getRouteMeta, normalizePath } from './seo/seo'
import {
  ArrowDown, ArrowUpRight, Menu, X, Mail, MessageCircle, Briefcase, CalendarDays,
  Sparkles, Quote, Layers3, Target, Zap, ShieldCheck,
} from 'lucide-react'

const values = [
  { icon: Target, title: 'Built around your needs', text: 'Every recommendation starts with your goals, your team and the way your business works.' },
  { icon: Layers3, title: 'Systems that connect', text: 'Your marketing, technology and customer experience should work together as one.' },
  { icon: ShieldCheck, title: 'Care in the details', text: 'Thoughtful setup, clear communication and dependable execution at every step.' },
  { icon: Zap, title: 'Practical progress', text: 'The focus stays on useful improvements your business can put to work.' },
]

const appear = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }
// Homepage "Selected work" cards. Each one opens its case study; the matching
// screenshots stay in the portfolio galleries (src/data/portfolioSamples.ts).
const firstSample = (category: string) => {
  const group = getPortfolioSamples().find(g => g.category === category)
  const item = group?.items.find(media => media.kind === 'image')
  return { src: item?.src ?? '', alt: item?.alt ?? `${category} sample` }
}
const featuredWork = [
  {
    key: 'renograte',
    category: 'Real Estate / PropTech',
    title: 'Renograte',
    description: 'Renovation-integrated real estate: a website experience that presents property potential, not just current condition.',
    href: '/case-studies/renograte',
    service: 'websites-funnels',
    media: { src: '/projects/websites/re%209.jpg', alt: 'Renograte real estate platform homepage' },
  },
  ...([['Workflow Builds', 'automation-workflow-builds', 'crm-automation', 'CRM & Automation'], ['Abandoned Cart', 'abandoned-cart-emails', 'email-marketing', 'Email Marketing'], ['Platform Integrations', 'platform-integrations', 'integrations', 'API & Integrations']] as const).map(([category, slug, service, label]) => {
    const group = getPortfolioSamples().find(g => g.category === category)
    return {
      key: slug,
      category: label,
      title: group?.title ?? category,
      description: group?.description ?? '',
      href: `/case-studies/${slug}`,
      service,
      media: firstSample(category),
    }
  }),
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)


  return (
    <main id="home" className="site-shell">
      <header className="topbar">
        <nav className="nav-wrap" aria-label="Main navigation">
            <a href="/" className="brand" onClick={closeMenu}><img src="/logo.jpg" alt="Anjolaoluwa Adekola logo" /><span>Anjolaoluwa Adekola</span></a>
          <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
            {[['Home', '/'], ['About', '/about']].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
            <ServicesNavMenu key={menuOpen ? 'menu-open' : 'menu-closed'} onNavigate={closeMenu} />
<a href="/#process" onClick={closeMenu}>Process</a>
            {[['Portfolio', '/portfolio'], ['Case Studies', '/case-studies'], ['Blog', '/blog'], ['Testimonials', '/testimonials'], ['Contact', '/contact']].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          </div>
          <a className="button button-small nav-cta" href="/contact" onClick={closeMenu}><span className="nav-cta-full">Let’s Work Together</span><span className="nav-cta-short">Let’s Talk</span> <ArrowUpRight size={16} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </header>

      <section className="hero section-wrap">
        <div className="hero-glow" />
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={appear} transition={{ duration: .65, staggerChildren: .12 }}>
          <motion.p className="eyebrow" variants={appear}><span className="availability-dot" /> DIGITAL MARKETING · AUTOMATION · SYSTEMS</motion.p>
          <motion.h1 className="hero-name" variants={appear}>{siteConfig.fullName} <span>— {siteConfig.jobTitle}</span></motion.h1>
          <motion.p className="hero-title" variants={appear}>Building smarter systems. Connecting technology. <em>Driving business growth.</em></motion.p>
          <motion.p className="hero-intro" variants={appear}>{siteConfig.name} is a CRM, automation and digital marketing specialist who helps businesses simplify operations, connect their tools and turn more opportunities into growth.</motion.p>
          <motion.div className="hero-actions" variants={appear}><a href="/contact" className="button">Work With Me</a><a href="/portfolio" className="text-link">Explore My Work <ArrowDown size={16} /></a></motion.div>
          <motion.div className="hero-footnote" variants={appear}><span className="availability-status"><i aria-hidden="true" /><span>{siteConfig.availability}</span></span><span className="footnote-separator" /><span>Strategy <b>·</b> Technology <b>·</b> Growth</span></motion.div>
        </motion.div>
        <motion.div className="portrait-wrap" initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .22 }}>
          <div className="portrait-outline" /><div className="portrait-frame"><img src="/profile.jpg" alt={`Portrait of ${siteConfig.name}, ${siteConfig.jobTitle}`} fetchPriority="high" /><div className="portrait-shade" /><div className="portrait-caption"><span className="caption-mark">AA</span><span><strong>Systems-minded.</strong><small>Growth-focused.</small></span><ArrowUpRight size={19} /></div></div>
          <div className="portrait-note"><Sparkles size={15} /> Marketing meets technology</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <StatsRow />

      <section id="about" className="about section-wrap section-pad">
        <div className="about-label"><p className="eyebrow">A LITTLE ABOUT ME</p></div>
        <div className="about-main"><h2>Technology should make business <em>easier.</em></h2><div className="about-body"><p className="lead">I work where digital marketing, business systems and technology meet—helping teams do more of their best work with less friction.</p><p>From CRM setup and API integrations to email journeys and websites, I turn disconnected tools and repetitive tasks into practical systems that support better customer experiences. I listen first, understand the real challenge, then build with care and clarity.</p><a href="#contact" className="inline-link">A little more about working together <ArrowUpRight size={16} /></a></div>
          <div className="expertise-strip"><span>CRM & customer journeys</span><span>Automation & integrations</span><span>Marketing & web experiences</span></div>
        </div>
      </section>

      <section id="services" className="services section-pad"><div className="section-wrap">
        <div className="section-heading"><div><p className="eyebrow">HOW I CAN HELP</p><h2>Good work starts with <em>the right system.</em></h2></div><p>Thoughtful digital solutions, shaped around the way your business needs to grow.</p></div>
        <div className="service-grid">{services.map((service, i) => { const Icon = service.icon; return <motion.article key={service.title} className="service-card" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={appear} transition={{ duration: .45, delay: i * .05 }}><div className="service-card-top"><span className="service-icon"><Icon size={21} /></span><span className="service-number">0{i + 1}</span></div><h3>{service.title}</h3><p>{service.description}</p><div className="tag-list">{service.tools.map(tag => <span key={tag}>{tag}</span>)}</div><a className="card-link" href={`/services/${service.slug}`} aria-label={`Learn about ${service.title}`}>Learn more <ArrowUpRight size={15} /></a></motion.article> })}</div>
      </div></section>

      <section className="platforms section-wrap section-pad"><div className="platform-intro"><p className="eyebrow">TOOLS I WORK WITH</p><h2>A connected <em>toolkit.</em></h2><p>Choosing the right platform for the job—and making it work with the rest of your stack.</p></div><div className="platform-marquee"><div className="platform-grid">{[...platforms, ...platforms].map((name, i) => <span className="platform-chip" key={`${name}-${i}`} aria-hidden={i >= platforms.length}><i>{String((i % platforms.length) + 1).padStart(2, '0')}</i>{name}</span>)}</div></div></section>

      <section id="work" className="work section-pad"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Real samples & <em>capabilities.</em></h2></div><p>Supplied screenshots and walkthroughs from CRM, email marketing and automation work. Browse all samples by category.</p></div><div className="project-grid project-grid-four">{featuredWork.map((item, i) => <motion.article className="project-card" key={item.key} whileHover={{ y: -5 }} transition={{ duration: .22 }}><a className="project-art-link" href={item.href}><div className={`project-art project-art-${(i % 3) + 1}`}><span className="project-id">{item.category.toUpperCase()}</span><MediaGallery title={`${item.title} featured sample`} items={[item.media]} /><span className="art-note">SUPPLIED<br />SAMPLE</span></div></a><div className="project-info"><p className="eyebrow">{services.find(service => service.slug === item.service)?.title}</p><h3><a href={item.href}>{item.title}</a></h3><p>{item.description}</p><div className="project-bottom"><a href={item.href} className="inline-link">Read case study <ArrowUpRight size={18} /></a><a href={`/services/${item.service}`} className="inline-link project-service-link">Service <ArrowUpRight size={15} /></a></div></div></motion.article>)}</div><a className="inline-link all-projects-link" href="/portfolio">Explore all portfolio samples <ArrowUpRight size={16} /></a></div></section>

      <section className="value-section section-pad"><div className="section-wrap value-layout"><div><p className="eyebrow">WHY WORK WITH ME</p><h2>Clear thinking.<br /><em>Careful doing.</em></h2><p className="value-intro">I bring marketing and technology together to solve the actual problem in front of your business.</p></div><div className="value-grid">{values.map(({ icon: Icon, title, text }, i) => <article className="value-item" key={title}><span>0{i + 1}</span><Icon size={21} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <ProcessSection />

<section className="testimonials section-wrap section-pad"><div className="testimonial-head"><div><p className="eyebrow">KIND WORDS</p><h2>Client experiences <em>in their words.</em></h2></div><a className="placeholder-label" href="/testimonials"><Quote size={16} /> VIEW TESTIMONIALS</a></div>{youtubeId(siteVideos.clientTestimonial.youtube) && <div className="home-testimonial-video"><YouTubeEmbed url={siteVideos.clientTestimonial.youtube} title="Client video testimonial" /><p>Video testimonial · Anterric Maxey</p></div>}{featuredReviews.length > 0 && <div className="home-review-grid">{featuredReviews.map((item, i) => <TestimonialCard key={`${item.proof}-${i}`} item={item} compact />)}</div>}</section>

      <section id="contact" className="contact section-pad"><div className="section-wrap contact-layout"><div className="contact-copy"><p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p><h2>Have a project in mind? <em>Let’s make it happen.</em></h2><p>Tell me what you are working on. Share as much or as little as you like and we can take it from there.</p><div className="contact-details">{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}><Mail size={17} /><span><small>EMAIL</small>{siteConfig.email}</span><ArrowUpRight size={15} /></a> : <p className="form-note">Add your email in <code>src/data/siteConfig.ts</code>.</p>}<a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /><span><small>WHATSAPP</small>+234 705 728 9672 · Message on WhatsApp</span><ArrowUpRight size={15} /></a><a href={siteConfig.upwork} target="_blank" rel="noreferrer"><Briefcase size={17} /><span><small>UPWORK</small>Hire me on Upwork</span><ArrowUpRight size={15} /></a>{siteConfig.bookingUrl && <a href="/contact#book"><CalendarDays size={17} /><span><small>BOOK A CALL</small>Pick a time that suits you</span><ArrowUpRight size={15} /></a>}<div className="social-links"><a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon network="instagram" /></a><a href={siteConfig.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon network="facebook" /></a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon network="linkedin" /></a><a href={siteConfig.upwork} target="_blank" rel="noreferrer" aria-label="Upwork"><Briefcase size={16} /></a>{siteConfig.otherSocials.map(social => <a href={social.url} key={social.label} target="_blank" rel="noreferrer">{social.label}</a>)}</div></div></div>
        <ContactForm id="contact-form" />
      </div></section>

      <SiteFooter topId="home" />
    </main>
  )
}

// initialPath is the page's URL path: from the browser, or from the prerender script at build time.
function RoutedApp({ initialPath }: { initialPath: string }) {
  const [path, setPath] = useState(() => normalizePath(initialPath))
  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname))
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest('a')
      if (!anchor || anchor.target || anchor.origin !== window.location.origin || !anchor.pathname.startsWith('/')) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.pathname.startsWith('/projects/')) return
      if (anchor.pathname === window.location.pathname && anchor.hash) {
event.preventDefault()
window.history.pushState({}, '', anchor.hash)
const target = document.querySelector(anchor.hash) as HTMLElement | null
if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))
return
}
      event.preventDefault()
      window.history.pushState({}, '', `${anchor.pathname}${anchor.search}${anchor.hash}`)
      setPath(normalizePath(anchor.pathname))
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }
    window.addEventListener('popstate', onPopState)
    document.addEventListener('click', onClick)
    return () => { window.removeEventListener('popstate', onPopState); document.removeEventListener('click', onClick) }
  }, [])
  // Title, description, canonical, social tags and structured data for the current page (src/seo/seo.ts).
  useEffect(() => { applyHeadTags(getRouteMeta(path)) }, [path])
useEffect(() => {
if (!window.location.hash) return
const target = document.querySelector(window.location.hash) as HTMLElement | null
if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))
}, [path])
  let content: ReactNode
  if (path === '/') return <HomePage />
  if (path === '/about') content = <AboutPage />
  else if (path === '/services') content = <ServicesPage />
  else if (path.startsWith('/services/')) content = <ServicesPage slug={path.split('/')[2]} />
  else if (path === '/portfolio') content = <PortfolioPage />
  else if (path.startsWith('/portfolio/')) { const [, , slug, projectSlug] = path.split('/'); content = <PortfolioPage slug={slug} projectSlug={projectSlug} /> }
  else if (path === '/case-studies') content = <CaseStudiesIndexPage />
 else if (path.startsWith('/case-studies/')) content = <CaseStudyDetailPage slug={path.split('/')[2]} />
 else if (path === '/blog') content = <BlogIndexPage />
 else if (path.startsWith('/blog/')) content = <BlogArticlePage slug={path.split('/')[2]} />
 else if (path === '/contact') content = <ContactPage />
  else if (path === '/testimonials') content = <TestimonialsPage />
  else content = <NotFound />
  return <PageShell><motion.div key={path} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .26 }}>{content}</motion.div></PageShell>
}

export default RoutedApp
