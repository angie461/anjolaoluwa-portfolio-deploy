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
  {
    slug: 'business-dashboard-vs-spreadsheet',
    title: 'Business Dashboard vs Spreadsheet: When to Switch',
    excerpt: 'Business dashboard vs spreadsheet: when a spreadsheet is still enough, the signs it is costing you time, and what a small business dashboard should show.',
    date: '2026-12-10',
    category: 'Dashboards',
    readingTime: '7 min read',
    tags: ['business dashboard', 'spreadsheets', 'small business', 'kpi tracking', 'reporting'],
    draft: false,
    content: [
      { type: 'paragraph', text: 'A spreadsheet is enough while one person updates it and the questions are simple. A business dashboard is the better choice once your numbers live in several tools, more than one person needs them, or you spend more time preparing a report than acting on it. If you are weighing a business dashboard vs a spreadsheet, the real question is not which one is better. It is whether your current setup still shows you what you need to decide, quickly and without manual work.' },
      { type: 'paragraph', text: 'I build CRMs, automations and dashboards for small businesses, so this is the decision I help owners make. Below is how I think about it, with no software to sell you.' },
      { type: 'heading', text: 'Business dashboard vs spreadsheet: the short answer' },
      { type: 'paragraph', text: 'A spreadsheet stores numbers that someone typed or pasted in. A dashboard reads numbers from the tools that already hold them (your CRM, email platform, payment processor, booking system) and shows the few that matter, usually refreshed automatically.' },
      { type: 'paragraph', text: 'That one difference explains almost everything else. A spreadsheet is only as current as the last person who updated it. A dashboard is as current as the tools feeding it.' },
      { type: 'list', items: ['Spreadsheet: flexible, familiar, cheap, and fully in your control. It depends on manual entry.', 'Dashboard: fast to read, shared by everyone who needs it, and updated without anyone copying numbers across.', 'The trade-off: a dashboard takes some setup up front, and it only shows what you decide to connect and track.'] },
      { type: 'heading', text: 'What is a small business dashboard?' },
      { type: 'paragraph', text: 'A small business dashboard is a single screen that pulls your most important numbers together so you can see how the business is doing at a glance. It is not a wall of charts. A good one answers a handful of questions you ask every week, such as how many new leads came in, how many turned into customers, what money is coming in, and what needs your attention today.' },
      { type: 'paragraph', text: 'Because it reads from your existing tools, nobody exports a file on Monday morning to build it. The data is already there. The dashboard just puts it in one place.' },
      { type: 'heading', text: 'When a spreadsheet is still the right tool' },
      { type: 'paragraph', text: 'I do not recommend a dashboard to everyone. A spreadsheet is usually the right choice when:' },
      { type: 'list', items: ['You are the only person who needs the numbers.', 'You track one or two things, like monthly income and expenses.', 'The data is small enough that updating it takes a few minutes.', 'You are still working out what you need to measure. A spreadsheet is a good place to experiment.'] },
      { type: 'paragraph', text: 'If that describes you, keep the spreadsheet and revisit this in six months. Spending money on a dashboard before you know which numbers matter is a common way to end up with something impressive that nobody opens.' },
      { type: 'heading', text: 'Signs it is time to move from a spreadsheet to a dashboard' },
      { type: 'paragraph', text: 'These are the patterns I see most often when a business has outgrown its spreadsheets:' },
      { type: 'list', items: ['You rebuild the same report every week. If you copy data from three tools into one sheet before each Monday meeting, that is work a dashboard can do for you.', 'Your numbers are in different places. Leads are in the CRM, sales are in the payment tool, and campaign results are in the email platform. No single tool shows the whole picture.', 'Different people have different versions. When two team members quote different numbers for the same thing, someone’s copy is out of date.', 'You find problems late. A lead that sat unanswered for four days, or a payment that failed, only shows up when you next look through the sheet.', 'The spreadsheet has become fragile. Nobody wants to touch the formulas in case something breaks, and only one person knows how it works.', 'You make decisions on a feeling because checking the data takes too long.'] },
      { type: 'paragraph', text: 'Two or three of these is a strong signal. One on its own is usually just an annoyance.' },
      { type: 'heading', text: 'What should a small business dashboard show?' },
      { type: 'paragraph', text: 'Start with the questions you ask most often, not with the charts a tool offers you. For most service businesses, a first dashboard covers four areas:' },
      { type: 'list', items: ['Leads: how many new enquiries came in this week, and where they came from.', 'Follow-up: how many leads have not been contacted yet, and how long they have been waiting.', 'Sales: how many leads became customers, and how much is in your pipeline.', 'Money: payments received, invoices outstanding, and anything overdue.'] },
      { type: 'paragraph', text: 'Keep it to roughly five to eight numbers. If everything is on the screen, nothing stands out. Every number should lead to a decision. If seeing it would never change what you do, leave it off.' },
      { type: 'callout', text: 'A useful test: for each number on your dashboard, ask what you would do differently if it went up or down. If you have no answer, remove it.' },
      { type: 'heading', text: 'How a dashboard works behind the scenes' },
      { type: 'paragraph', text: 'A dashboard is only as good as the connections behind it. In practice there are three layers:' },
      { type: 'list', items: ['The sources: your CRM (GoHighLevel and HubSpot are common ones), your email platform, your payment tool and your booking calendar.', 'The connections: automations or integrations, often built with Make, Zapier or n8n, that move the right data from each tool into one place.', 'The view: the dashboard itself, which turns that data into the handful of numbers you read.'] },
      { type: 'paragraph', text: 'Most of the effort is in the middle layer. If a lead is tagged differently in two tools, or a payment is not linked back to the customer, the dashboard shows wrong numbers, and a wrong dashboard is worse than a slow spreadsheet. This is why I clean up how data is recorded before I build any charts.' },
      { type: 'heading', text: 'Say you get 40 leads a month: what changes?' },
      { type: 'paragraph', text: 'Here is a simple, made-up example. Say you get 40 new leads a month from your website, ads and referrals. In a spreadsheet, someone adds each lead by hand, marks whether they replied, and updates the status when a deal closes. It works, but only if it gets done every day.' },
      { type: 'paragraph', text: 'With a dashboard connected to your CRM, each lead is recorded when the form is submitted. You open one screen and see how many are new, how many have been contacted and how many are waiting. If five leads have had no reply for two days, you see it immediately and can act, instead of finding out at the end of the month.' },
      { type: 'paragraph', text: 'The time saved matters, but the bigger gain is catching things while they can still be fixed.' },
      { type: 'heading', text: 'Common mistakes when switching to a dashboard' },
      { type: 'list', items: ['Tracking too much. A crowded dashboard hides the numbers that matter.', 'Tracking vanity numbers. Page views and follower counts look good but rarely drive decisions. Focus on leads, replies, sales and cash.', 'Skipping the data cleanup. Messy source data gives confident-looking wrong answers.', 'Building it for one person. If your team never sees it, it will not change how they work.', 'Treating it as finished. Your business changes, so review what the dashboard shows every few months.'] },
      { type: 'heading', text: 'How to start without a big project' },
      { type: 'paragraph', text: 'You do not need to replace everything at once. A sensible way to begin:' },
      { type: 'list', items: ['Write down the five questions you ask about your business every week.', 'Note where the answer to each one lives today.', 'Fix any gaps in how that data is recorded, such as missing lead sources or inconsistent statuses.', 'Connect the tools and build one simple view with those numbers.', 'Use it for a month, then add or remove numbers based on what you actually looked at.'] },
      { type: 'paragraph', text: 'Keep your spreadsheet running alongside it for the first few weeks so you can check that the two agree. Once you trust the dashboard, retire the manual version.' },
      { type: 'heading', text: 'FAQ: business dashboards and spreadsheets' },
      { type: 'heading', text: 'Is a dashboard better than a spreadsheet?' },
      { type: 'paragraph', text: 'Not always. A dashboard is better when your data sits in several tools and several people need to see it. A spreadsheet is better for small, simple tracking that one person manages. Many businesses use both: spreadsheets for analysis and a dashboard for the numbers they check every week.' },
      { type: 'heading', text: 'Can I build a dashboard in Excel or Google Sheets?' },
      { type: 'paragraph', text: 'Yes. Both can chart your data and look like a dashboard. The limitation is that someone still has to get the data into them. If you connect your tools so the sheet fills itself, it works much more like a real dashboard.' },
      { type: 'heading', text: 'What is the difference between a KPI dashboard and a regular report?' },
      { type: 'paragraph', text: 'A report is a snapshot you build at a point in time. A KPI dashboard shows your key numbers continuously, so you can spot changes as they happen instead of after the month ends.' },
      { type: 'heading', text: 'How do I know which numbers to put on my dashboard?' },
      { type: 'paragraph', text: 'Start with the decisions you make most often, then work backwards to the numbers that inform them. For most service businesses that means leads, follow-up speed, conversions and cash.' },
      { type: 'heading', text: 'Want help deciding?' },
      { type: 'paragraph', text: 'If you are not sure whether a dashboard would pay off for your business, I am happy to take a look at how you track things today and tell you honestly whether it is worth it. Get in touch or book a discovery call and we can talk it through.' },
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
