// Blog posts live as data in this file (local-files-first approach).
// To publish: append a post with `draft: false`. To unpublish: set `draft: true`
// or delete the entry. Drafts never appear in routes, sitemap or the index.
// Only published posts get prerendered pages and SEO meta.
// FUTURE (Sanity migration): replace getPublishedPosts/getPost/getRelatedPosts
// with a Sanity client; keep the Post shape and component contracts unchanged.

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'callout'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }

export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  readingTime: string
  cover?: string
  coverAlt?: string
  tags: string[]
  draft: boolean
  content: BlogBlock[]
}

export const posts: Post[] = [
  {
    slug: 'how-this-blog-works',
    title: 'How this blog works (format guide)',
    excerpt: 'A hidden sample post showing the block format future articles will use. It stays in draft until real posts are ready.',
    date: '2026-11-30',
    category: 'Notes',
    readingTime: '2 min read',
    tags: ['meta'],
    draft: true,
    content: [
      { type: 'paragraph', text: 'This is a draft sample demonstrating each content block: paragraphs, headings, lists, quotes, callouts and images.' },
      { type: 'heading', text: 'A section heading' },
      { type: 'list', items: ['First point', 'Second point', 'Third point'] },
      { type: 'quote', text: 'A pull quote from the article.', cite: 'Author name' },
      { type: 'callout', text: 'A highlighted callout box for key takeaways.' },
    ],
  },
]

export const getPublishedPosts = () => posts.filter(post => !post.draft)
export const getPost = (slug: string) => posts.find(post => post.slug === slug && !post.draft)
export const getRelatedPosts = (slug: string, count = 2) => {
  const current = posts.find(post => post.slug === slug)
  if (!current) return []
  return getPublishedPosts()
    .filter(post => post.slug !== slug)
    .sort((a, b) => {
      const aScore = a.tags.filter(tag => current.tags.includes(tag)).length + (a.category === current.category ? 1 : 0)
      const bScore = b.tags.filter(tag => current.tags.includes(tag)).length + (b.category === current.category ? 1 : 0)
      return bScore - aScore
    })
    .slice(0, count)
}
export const getBlogCategories = () => [...new Set(getPublishedPosts().map(post => post.category))]
