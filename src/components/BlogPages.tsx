import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, CalendarDays, Search } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { getBlogCategories, getPost, getPublishedPosts, getRelatedPosts, type BlogBlock } from '../data/blog'

const appear = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'heading': return <h2>{block.text}</h2>
    case 'list': return <ul>{block.items.map(item => <li key={item}>{item}</li>)}</ul>
    case 'quote': return <blockquote><p>{block.text}</p>{block.cite && <cite>— {block.cite}</cite>}</blockquote>
    case 'callout': return <aside className="blog-callout"><p>{block.text}</p></aside>
    case 'image': return <figure><img src={block.src} alt={block.alt} loading="lazy" />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
    default: return <p>{block.text}</p>
  }
}

export function BlogIndexContent() {
  const posts = getPublishedPosts()
  const categories = getBlogCategories()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const visible = posts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory
    const haystack = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`.toLowerCase()
    return matchesCategory && haystack.includes(query.toLowerCase())
  })
  const [featured, ...rest] = visible
  return (
    <>
      <div className="blog-controls">
        <label className="blog-search"><Search size={16} /><input type="search" placeholder="Search articles…" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search articles" /></label>
        {categories.length > 0 && (
          <div className="portfolio-filters" role="group" aria-label="Filter by category">
            {['All', ...categories].map(category => (
              <button type="button" key={category} aria-pressed={activeCategory === category} className={activeCategory === category ? 'filter-active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>
            ))}
          </div>
        )}
      </div>
      {!posts.length ? (
        <div className="media-empty"><span>NO ARTICLES YET</span><p>New articles will appear here soon. In the meantime, explore the services or get in touch.</p></div>
      ) : !visible.length ? (
        <div className="media-empty"><span>NO MATCHES</span><p>Try a different search or category.</p></div>
      ) : (
        <>
          {featured && (
            <motion.a className="blog-featured" href={`/blog/${featured.slug}`} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={appear} transition={{ duration: 0.4 }}>
              {featured.cover && <img src={featured.cover} alt={featured.coverAlt || featured.title} loading="lazy" />}
              <div><p className="eyebrow">FEATURED · {featured.category.toUpperCase()}</p><h2>{featured.title}</h2><p>{featured.excerpt}</p><p className="blog-meta"><time dateTime={featured.date}>{featured.date}</time> · {featured.readingTime}</p></div>
            </motion.a>
          )}
          <div className="route-card-grid blog-grid">
            {rest.map((post, i) => (
              <motion.a className="route-card" href={`/blog/${post.slug}`} key={post.slug} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={appear} transition={{ duration: 0.4, delay: i * 0.05 }}>
                {post.cover && <img className="blog-card-cover" src={post.cover} alt={post.coverAlt || post.title} loading="lazy" />}
                <span className="route-card-index">{post.category.toUpperCase()}</span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <p className="blog-meta"><time dateTime={post.date}>{post.date}</time> · {post.readingTime}</p>
                <span className="inline-link">Read article <ArrowUpRight size={15} /></span>
              </motion.a>
            ))}
          </div>
        </>
      )}
    </>
  )
}

export function BlogArticleContent({ slug }: { slug: string }) {
  const post = getPost(slug)
  if (!post) return null
  const related = getRelatedPosts(slug)
  return (
    <>
      <div className="case-hero section-wrap">
        <a className="back-link" href="/blog"><ArrowLeft size={15} /> All articles</a>
        <p className="eyebrow">BLOG · {post.category.toUpperCase()}</p>
        <h1>{post.title}</h1>
        <p className="blog-meta"><time dateTime={post.date}>{post.date}</time> · {post.readingTime}</p>
        <div className="tag-list">{post.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      {post.cover && <div className="section-wrap cs-hero-media"><img src={post.cover} alt={post.coverAlt || post.title} loading="eager" /></div>}
      <div className="section-wrap blog-article">
        {post.content.map((block, i) => <Block key={i} block={block} />)}
      </div>
      {related.length > 0 && (
        <div className="section-wrap related-list">
          <p className="eyebrow">RELATED ARTICLES</p>
          {related.map(item => <a href={`/blog/${item.slug}`} key={item.slug}>{item.title}<ArrowUpRight size={15} /></a>)}
        </div>
      )}
      <section className="route-cta">
        <div className="section-wrap">
          <div><p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p><h2>Enjoyed this? Let’s talk about your project.</h2></div>
          <div className="cs-closing-actions">
            <a className="button" href="/contact">Start a conversation <ArrowUpRight size={17} /></a>
            {siteConfig.bookingUrl && <a className="inline-link" href="/contact#book"><CalendarDays size={16} /> Book a discovery call <ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </section>
    </>
  )
}
