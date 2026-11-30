// Case studies: long-form project stories, one file per site.
// Every section is OPTIONAL; the template in src/components/CaseStudyPage.tsx
// renders only the sections a study has, so future studies can use a different
// combination without redesigning the page.
//
// To add a study: append an entry to `caseStudies`, put its real screenshots in
// public/projects/, then run the build. The page, its sitemap entry and its
// search description are generated from this file.
//
// House rules: no invented results, testimonials, metrics, technologies or
// functionality. Screenshots must be real files that exist in public/.
import { portfolioSamples, type SampleGroup } from './portfolioSamples'

const asset = (path: string) => `/projects/${path.split('/').map(encodeURIComponent).join('/')}`

const sampleGroup = (category: string): SampleGroup | undefined =>
  portfolioSamples.find(group => group.category === category)

/** Real screenshots from a portfolio sample group, so paths always exist. */
const galleryFrom = (category: string, limit = 8) => (sampleGroup(category)?.items ?? []).filter(item => item.kind === 'image').slice(0, limit)

const heroFrom = (category: string, fallback: string, alt: string) => {
  const first = sampleGroup(category)?.items.find(item => item.kind === 'image')
  return { src: first?.src ?? asset(fallback), alt: first?.alt ?? alt }
}

export type CsPair = { title: string; body: string }

export type CsFact = { label: string; value: string }

export type CsAudience = { title: string; tagline: string; bullets: string[] }

export type CsFeature = {
  title: string
  body?: string
  bullets?: string[]
  /** Short emphasised line under the bullets (e.g. the design principle). */
  note?: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  /** Shown instead of an image when no real screenshot exists. Never invent paths. */
  placeholder?: string
}

export type CsGalleryItem = { src: string; alt: string; caption?: string }

export type CaseStudy = {
  slug: string
  title: string
  /** Short label used on cards and the index, e.g. "Real Estate / PropTech". */
  category: string
  service?: string
  tags: string[]
  heroImage: string
  heroImageAlt: string
  headline: string
  description: string
  /** 2. Project overview */
  overview?: { paragraphs: string[]; facts?: CsFact[] }
  /** 3. Challenge */
  challenge?: { intro: string[]; groups?: { label: string; question: string }[]; presentedAs?: string }
  /** 4. Strategy */
  strategy?: { intro?: string; pillars: CsPair[] }
  /** 5. Solution */
  solution?: { intro: string; body?: string[] }
  /** 6. Features and functionality */
  features?: { intro?: string; items: CsFeature[]; audienceCards?: CsAudience[]; audienceNote?: string }
  /** 7. UX and design decisions */
  uxDecisions?: { intro?: string; items: CsPair[] }
  /** 8. User journey */
  journey?: { intro?: string; steps: { title: string; body?: string; options?: string[] }[]; note?: string }
  /** 9. Screenshots and visual demonstrations */
  gallery?: { intro?: string; items: CsGalleryItem[] }
  /** 10. Results (optional note is shown above the cards) */
  intendedImpact?: { note?: string; items: CsPair[] }
  /** 11. Closing CTA. Defaults to the standard contact CTA. */
  closing?: { headline: string; ctaLabel: string; href?: string }
}

// Real Renograte screenshots. "re 9" is the homepage hero, "re 10" the full
// homepage, "re 3" the estimator, "re 11" the listings, "re 12" a property page,
// "renograte" the agents directory and "re 2" the community forum.
const renograteHero = asset('websites/re 9.jpg')

export const caseStudies: CaseStudy[] = [
  {
    slug: 'renograte',
    title: 'Renograte',
    category: 'Real Estate / PropTech',
    service: 'websites-funnels',
    tags: ['Real Estate', 'PropTech', 'UX Strategy', 'Website Experience'],
    heroImage: renograteHero,
    heroImageAlt: 'Renograte homepage: property search hero with renovation-focused positioning',
    headline: 'Reimagining real estate through renovation opportunities.',
    description: 'A digital experience designed to turn renovation potential into a property selling advantage.',
    overview: {
      paragraphs: [
        'Renograte is a renovation-integrated real estate platform designed to help real estate professionals present properties differently, helping buyers visualize the potential of a home through renovation allowances and transformation opportunities.',
        'Instead of selling a property solely based on its current appearance, the platform reframes the listing around what the property could become.',
      ],
      facts: [
        { label: 'Industry', value: 'Real Estate / PropTech' },
        { label: 'Project type', value: 'Website and digital product experience' },
        { label: 'Project focus', value: 'Website experience, UX strategy and property discovery' },
        { label: 'Primary audiences', value: 'Real estate agents, home sellers, homebuyers and contractors' },
        { label: 'Core concept', value: 'Renovation-integrated real estate' },
        { label: 'Primary objective', value: 'Communicate the value proposition and facilitate property discovery around renovation opportunities' },
      ],
    },
    challenge: {
      intro: [
        'Traditional property listings primarily focus on a property’s existing condition, price, location and features.',
        'But for properties that could benefit from renovation, the current condition may not communicate their full potential to prospective buyers. This creates several opportunities:',
      ],
      groups: [
        { label: 'For sellers', question: 'How do you communicate the potential value of a property that may need work?' },
        { label: 'For buyers', question: 'How do you understand what a property could become before committing?' },
        { label: 'For real estate agents', question: 'How do you differentiate listings and present renovation opportunities more effectively?' },
        { label: 'For contractors', question: 'How do you connect with buyers and sellers who are actively exploring renovation?' },
      ],
      presentedAs:
        'How can a real estate platform make renovation potential an integral part of the property-buying and selling experience, rather than an afterthought?',
    },
    strategy: {
      intro:
        'Rather than building another conventional property listings website, the concept was structured around a transformation-oriented property experience.',
      pillars: [
        { title: 'Property Discovery', body: 'Discover homes based on their potential, not just their present condition.' },
        { title: 'Financial Clarity', body: 'Introduce renovation allowance concepts to help buyers better understand the transformation opportunity.' },
        { title: 'Connected Ecosystem', body: 'Create a platform experience relevant to agents, buyers, sellers and contractors.' },
      ],
    },
    solution: {
      intro: 'A website built around the transformation journey.',
      body: [
        'Each area of the site answers one part of the same question: what is this property today, and what could it become?',
      ],
    },
    features: {
      intro: 'Five connected parts of the experience carry visitors from the concept to a property they want to explore.',
      items: [
        {
          title: 'Conversion-focused homepage',
          body: 'The homepage introduces the concept immediately, communicating the platform’s value proposition without forcing visitors to understand the entire business before taking action.',
          bullets: [
            'A clear positioning statement.',
            'Renovation allowance estimator entry point.',
            'Property preview functionality.',
            'Calls to action for exploring listings.',
            'Audience-specific pathways.',
          ],
          note: 'The objective was to reduce ambiguity and get visitors into the platform’s core experience quickly.',
          image: asset('websites/re 10.jpg'),
          imageAlt: 'Full Renograte homepage from hero to footer, including search, listings preview and audience sections',
          imageCaption: 'The homepage end to end: positioning, search, listings preview and audience sections.',
        },
        {
          title: 'Renovation allowance estimator',
          body: 'The estimator is positioned as one of the platform’s key interactive entry points. Rather than requiring visitors to navigate through several pages before understanding the value proposition, the concept introduces a calculator directly within the primary experience.',
          bullets: [
            'Gives visitors an interactive entry point.',
            'Connects property browsing with renovation value.',
            'Encourages exploration.',
            'Creates a potential lead-generation opportunity.',
          ],
          note: 'The screenshot shows the estimator interface as presented on the site. Calculation logic and outputs are not represented here.',
          image: asset('websites/re 3.jpg'),
          imageAlt: 'Renograte renovation allowance estimator comparing seller and buyer pay-at-closing options',
          imageCaption: 'The renovation allowance estimator section.',
        },
        {
          title: 'Featured property experience',
          body: 'The featured listing section introduces a more contextual property experience. Rather than presenting only a property image and asking visitors to imagine the possibilities, the interface combines property information with renovation-related details and transformation positioning.',
          bullets: [
            'Property imagery.',
            'Entry price.',
            'Renovation allowance.',
            'Estimated transformed value.',
            'Property specifications.',
            'Renovation-oriented storytelling.',
          ],
          note: 'The design principle: present the property as a potential transformation, not simply an existing structure.',
          image: asset('websites/re 12.jpg'),
          imageAlt: 'Renograte property page showing price, photos and property specifications',
          imageCaption: 'A property page: imagery, entry price and specifications together in one view.',
        },
        {
          title: 'Property discovery and filtering',
          body: 'The listings experience is designed to make property exploration more purposeful. The visual layout introduces property cards alongside relevant financial and property information, with category filters such as All listings, Buyer ready, Cosmetic fit and Equity play.',
          note: 'The cards communicate property details, estimated renovation allowances and entry prices, giving users more context during property discovery.',
          image: asset('websites/re 11.jpg'),
          imageAlt: 'Renograte MLS listings page with a map and property cards showing price and specifications',
          imageCaption: 'The listings experience: map, property cards and filters.',
        },
        {
          title: 'Audience-specific journeys',
          body: 'One of the important structural decisions was to acknowledge that the platform serves multiple audiences, each with different motivations. The “Who Is Renograte For?” section gives each one a clear pathway.',
        },
      ],
      audienceCards: [
        {
          title: 'Real Estate Agents',
          tagline: 'Sell the opportunity.',
          bullets: ['Differentiated listing presentation.', 'Potentially higher-value positioning.', 'Renovation-integrated selling experience.'],
        },
        {
          title: 'Contractors',
          tagline: 'Connect with opportunities.',
          bullets: ['Network opportunities.', 'Project opportunities.', 'Access to renovation-focused prospects.'],
        },
        {
          title: 'Home Sellers',
          tagline: 'Present potential.',
          bullets: ['Sell homes with renovation opportunities.', 'Explore renovation positioning.', 'Understand the platform’s selling approach.'],
        },
        {
          title: 'Home Buyers',
          tagline: 'See what is possible.',
          bullets: ['Discover renovation-ready opportunities.', 'Explore transformation potential.', 'Understand property allowances.'],
        },
      ],
      audienceNote: 'The experience gives each audience a clear pathway without making the homepage feel like four separate websites.',
    },
    uxDecisions: {
      items: [
        { title: 'Dark, immersive hero', body: 'Creates a premium real estate atmosphere and emphasizes the primary message.' },
        { title: 'Calculator near the hero', body: 'Makes the core concept interactive early in the journey.' },
        { title: 'Featured property storytelling', body: 'Demonstrates how the concept applies to real listings.' },
        { title: 'Structured listing cards', body: 'Makes property information easier to scan.' },
        { title: 'Audience-specific sections', body: 'Helps different users understand their relationship with the platform.' },
        { title: 'Testimonials section', body: 'Adds a trust-building component.' },
        { title: 'Multiple CTA pathways', body: 'Supports exploration and different visitor intentions.' },
        { title: 'Consistent visual hierarchy', body: 'Guides visitors from the concept toward exploration.' },
      ],
    },
    journey: {
      intro: 'One entry point, three natural routes forward.',
      steps: [
        { title: 'Land on Renograte', body: 'The visitor arrives and understands the renovation concept.' },
        { title: 'Choose an entry point', options: ['Explore properties', 'Use the renovation estimator', 'Learn how Renograte works'] },
        {
          title: 'Follow the pathway',
          body: 'Exploring properties leads to property details. The estimator leads to renovation value. Learning how it works leads to an audience-specific pathway.',
        },
        { title: 'Take the next step', body: 'Each pathway leads toward a relevant next action or engagement opportunity.' },
      ],
      note: 'Deliberately simple: one decision at the top, a clear destination at the end of every route.',
    },
    gallery: {
      intro: 'More views of the live interface.',
      items: [
        { src: asset('websites/renograte.jpg'), alt: 'Renograte agents directory page with search and filters', caption: 'Agents directory.' },
        { src: asset('websites/re 10.jpg'), alt: 'Full Renograte homepage with search, listings preview and audience sections', caption: 'The full homepage.' },
        { src: asset('websites/re 2.jpg'), alt: 'Renograte community forum page', caption: 'Community forum.' },
        { src: asset('websites/re 11.jpg'), alt: 'Renograte MLS listings with map', caption: 'Listings and map view.' },
        { src: asset('websites/re 12.jpg'), alt: 'Renograte property detail page', caption: 'Property detail page.' },
        { src: asset('websites/re 3.jpg'), alt: 'Renograte renovation estimator', caption: 'Renovation allowance estimator.' },
      ],
    },
    intendedImpact: {
      items: [
        { title: 'Clearer positioning', body: 'Communicate what makes Renograte different from traditional property listing platforms.' },
        { title: 'Greater visitor engagement', body: 'Introduce an interactive estimator and property discovery experience.' },
        { title: 'Better audience navigation', body: 'Make it easier for agents, sellers, buyers and contractors to identify relevant pathways.' },
        { title: 'Stronger property presentation', body: 'Highlight renovation opportunities alongside traditional property details.' },
        { title: 'Conversion opportunities', body: 'Create clearer pathways toward property exploration, inquiries and engagement.' },
      ],
    },
    closing: {
      headline: 'Have a business idea that needs a better digital experience?',
      ctaLabel: 'Let’s build something.',
    },
  },
  {
    slug: 'automation-workflow-builds',
    title: 'Automation workflow builds',
    category: 'CRM & Automation',
    service: 'crm-automation',
    tags: ['CRM', 'GoHighLevel', 'Workflow Design', 'Automation'],
    heroImage: heroFrom('Workflow Builds', 'automation-workflows/missed-call-text-back.jpg', 'Automation workflow editor showing triggers, waits and follow-up actions').src,
    heroImageAlt: heroFrom('Workflow Builds', 'automation-workflows/missed-call-text-back.jpg', 'Automation workflow editor showing triggers, waits and follow-up actions').alt,
    headline: 'Automations built around how a business actually works.',
    description:
      'Workflow builds that turn repetitive follow-up into dependable sequences, with triggers, timed waits, branching and clear next actions.',
    overview: {
      paragraphs: [
        'This collection shows workflow builds inside a CRM automation platform: the screens behind the automations that answer enquiries, route leads and make sure follow-up happens without anyone having to remember it.',
        'Each build follows the same principle — start from a real event in the business (a missed call, a new enquiry, a form submission), then give it a clear, repeatable response.',
        'The screenshots in this case study are real captures from the workflow editor.',
      ],
      facts: [
        { label: 'Work', value: 'CRM automation workflows' },
        { label: 'Platform', value: 'GoHighLevel' },
        { label: 'Evidence', value: 'Workflow editor captures and screen recordings' },
        { label: 'Recordings', value: '5 December 2024, 12 December 2024 and 28 June 2025' },
      ],
    },
    features: {
      intro: 'What the captures show.',
      items: [
        {
          title: 'Missed Call Text-Back',
          body: 'When a call is missed, the workflow sends an SMS immediately, waits five minutes, then follows up with an email and a task for the team, so no enquiry goes quiet.',
          bullets: ['Trigger: missed call', 'Automatic SMS reply', 'Timed wait before follow-up', 'Email and internal task'],
        },
        {
          title: 'Triggers and branching',
          body: 'Workflows start from the events that matter in a pipeline, then branch according to what the contact does next instead of treating every lead the same way.',
          bullets: ['Event-based triggers', 'Conditional branches', 'Different paths for different responses'],
        },
        {
          title: 'Timed sequences',
          body: 'Waits pace the follow-up to the rhythm of a conversation: immediate acknowledgement, then a measured series of messages rather than a burst of noise.',
        },
        {
          title: 'Tasks and handoffs',
          body: 'Where a human decision is needed, the automation creates a task so the next step lands with a person rather than disappearing.',
        },
      ],
    },
    gallery: {
      intro: 'Workflow editor captures and screen recordings from the builds.',
      items: galleryFrom('Workflow Builds', 8),
    },
    closing: {
      headline: 'Need follow-up you can rely on?',
      ctaLabel: 'Let’s map your workflows.',
    },
  },
  {
    slug: 'abandoned-cart-emails',
    title: 'Abandoned cart emails',
    category: 'Email Marketing',
    service: 'email-marketing',
    tags: ['Email Marketing', 'Retention', 'Klaviyo', 'Lifecycle'],
    heroImage: heroFrom('Abandoned Cart', 'email-marketing/abandoned-cart/sample_16.png', 'Abandoned cart email design sample').src,
    heroImageAlt: heroFrom('Abandoned Cart', 'email-marketing/abandoned-cart/sample_16.png', 'Abandoned cart email design sample').alt,
    headline: 'Recovering the sales that checkout left behind.',
    description:
      'Abandoned cart email designs and automation flows that bring shoppers back to the products they were ready to buy.',
    overview: {
      paragraphs: [
        'This collection brings together abandoned cart email designs and the automation flows behind them: the messages a shopper receives after leaving items in a basket.',
        'The work covers both sides of the experience — how the emails look and how the sequence decides when to send them.',
        'Every image here is a real capture from the email platform.',
      ],
      facts: [
        { label: 'Work', value: 'Abandoned cart email design and flows' },
        { label: 'Platform', value: 'Klaviyo' },
        { label: 'Evidence', value: 'Email design and automation flow captures' },
      ],
    },
    features: {
      intro: 'What the samples show.',
      items: [
        {
          title: 'Cart reminder design',
          body: 'Product-led emails that show the items left behind, with a clear route back to the store and brand styling consistent with the rest of the campaign work.',
        },
        {
          title: 'Automation flows',
          body: 'The sequences that decide when a reminder is sent, so recovery messages reach shoppers at useful moments rather than at random.',
        },
        {
          title: 'Brand-safe templates',
          body: 'Reusable layouts so a new cart sequence can be built from proven structure instead of starting from a blank page each time.',
        },
      ],
    },
    gallery: {
      intro: 'Abandoned cart designs and flow captures.',
      items: galleryFrom('Abandoned Cart', 8),
    },
    closing: {
      headline: 'Losing sales at checkout?',
      ctaLabel: 'Let’s plan your recovery emails.',
    },
  },
  {
    slug: 'platform-integrations',
    title: 'Platform integrations',
    category: 'API & Integrations',
    service: 'integrations',
    tags: ['Integrations', 'Email Delivery', 'Domains', 'API'],
    heroImage: heroFrom('Platform Integrations', 'integrations/integration.jpg', 'Platform integration settings screen').src,
    heroImageAlt: heroFrom('Platform Integrations', 'integrations/integration.jpg', 'Platform integration settings screen').alt,
    headline: 'Making separate tools behave like one system.',
    description:
      'Integration setup screens from connected applications, email delivery services and domain configuration.',
    overview: {
      paragraphs: [
        'This collection shows integration and configuration work: the screens where separate business tools are connected so information moves between them without manual re-entry.',
        'The captures cover connected applications, email delivery configuration and domain setup inside the CRM.',
        'Every image is a real capture from the configuration screens.',
      ],
      facts: [
        { label: 'Work', value: 'Platform integrations and configuration' },
        { label: 'Evidence', value: 'Integration and settings screen captures' },
      ],
    },
    features: {
      intro: 'What the samples show.',
      items: [
        {
          title: 'Connected applications',
          body: 'Screens from connected third-party tools, showing how external services are linked into the CRM.',
        },
        {
          title: 'Email delivery configuration',
          body: 'Mailgun setup screens used to route and deliver email reliably from the platform.',
        },
        {
          title: 'Domain configuration',
          body: 'Domain setup for sending and hosting, so email and pages use the business’s own address.',
        },
      ],
    },
    gallery: {
      intro: 'Integration and configuration captures.',
      items: galleryFrom('Platform Integrations', 8),
    },
    closing: {
      headline: 'Tools that don’t talk to each other?',
      ctaLabel: 'Let’s connect them.',
    },
  },
]

export const getCaseStudies = () => caseStudies
export const getCaseStudy = (slug: string) => caseStudies.find(study => study.slug === slug)
