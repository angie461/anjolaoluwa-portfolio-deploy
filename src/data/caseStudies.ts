// Case studies: long-form project stories with OPTIONAL sections.
// Every section except slug/title renders only when present, so each study
// shows what it has and a future study can use a different combination.
// To add a study: append an entry to `caseStudies` (copy the Renograte shape),
// add its route to getRoutes()/getRouteMeta() in src/seo/seo.ts, and it
// prerenders automatically. Screenshots must be real files in public/.

export type CaseStudyFeature = {
  title: string
  body: string
  bullets?: string[]
  image?: string
  imageAlt?: string
  /** Shown when no real screenshot exists yet. Never invent an asset path. */
  placeholder?: string
}

export type CaseStudyJourneyStep = { title: string; body: string }

export type CaseStudy = {
  slug: string
  title: string
  category: string
  service?: string
  tags: string[]
  heroImage: string
  heroImageAlt: string
  headline: string
  intro: string
  overview?: string[]
  facts?: { label: string; value: string }[]
  audiences?: { title: string; body: string }[]
  coreConcept?: string
  objective?: string
  challengeIntro?: string
  challengeQuestions?: string[]
  challengeHeadline?: string
  challengeBody?: string
  strategy?: { title: string; body: string }[]
  solutionIntro?: string
  features?: CaseStudyFeature[]
  uxDecisions?: { title: string; body: string }[]
  journey?: CaseStudyJourneyStep[]
  /** Intended outcomes — never present these as measured results. */
  intendedResults?: { title: string; body: string }[]
  closingHeadline?: string
  closingBody?: string
  closingCtaLabel?: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'renograte',
    title: 'Renograte',
    category: 'Real Estate Platform',
    service: 'websites-funnels',
    tags: ['Real Estate', 'Web Platform', 'UX Strategy', 'GoHighLevel'],
    heroImage: '/projects/websites/renograte.jpg',
    heroImageAlt: 'Renograte real estate platform homepage screenshot',
    headline: 'Reimagining real estate through renovation opportunities.',
    intro:
      'Renograte is a real estate platform concept that turns overlooked, renovation-ready properties into clear investment opportunities — pairing property discovery with guidance on what a renovation could unlock.',
    overview: [
      'Many promising properties are dismissed at first glance because buyers cannot picture what they could become. Renograte closes that gap: instead of listing houses as they are, it presents each property alongside its renovation potential, so investors and homebuyers can evaluate the opportunity, not just the current condition.',
      'This case study lays out the strategy, features and experience decisions behind the Renograte concept — from the renovation allowance estimator to the guided property journey.',
    ],
    facts: [
      { label: 'Project type', value: 'Real estate web platform (concept)' },
      { label: 'Role', value: 'Strategy, UX and platform build' },
      { label: 'Platform', value: 'GoHighLevel' },
    ],
    audiences: [
      { title: 'First-time investors', body: 'People exploring property investment who need renovation costs and potential returns translated into plain language.' },
      { title: 'Homebuyers', body: 'Buyers open to fixer-uppers who want to understand what a property could become before committing.' },
      { title: 'Real estate partners', body: 'Agents and renovation professionals who need a clear way to present opportunity-rich listings.' },
      { title: 'Renovation-curious browsers', body: 'Visitors discovering what renovation could unlock, guided step by step rather than overwhelmed.' },
    ],
    coreConcept:
      'Every listing answers two questions at once: what is this property today, and what could it become? Renovation potential is part of the listing itself — not a separate conversation.',
    objective:
      'Make renovation opportunities legible to non-experts, so more buyers can confidently consider properties they would otherwise scroll past.',
    challengeIntro:
      'Renovation-ready properties are some of the best opportunities in real estate — and some of the hardest to sell online. The challenge was never the properties themselves.',
    challengeQuestions: [
      'How do you show a property’s future without misleading anyone about its present?',
      'How do you talk renovation costs with people who have never renovated before?',
      'How do you keep investors, homebuyers and partners engaged in one experience?',
      'How do you build trust when the product is potential, not polish?',
    ],
    challengeHeadline: 'Potential is hard to photograph.',
    challengeBody:
      'A standard listing shows what is. Renograte had to show what could be — honestly, without overpromising. That meant designing every screen to balance aspiration with clarity: real photos and real numbers first, vision second, and always labelled as such.',
    strategy: [
      { title: 'Lead with honesty', body: 'Real property photos, real condition notes and realistic cost ranges come before any vision of the finished home. Trust is the conversion strategy.' },
      { title: 'Translate expertise', body: 'Renovation knowledge — allowances, timelines, scope — is rewritten for people who have never managed a project, with estimators and guides doing the heavy lifting.' },
      { title: 'Guide, don’t overwhelm', body: 'A simple step-by-step journey moves visitors from discovery to enquiry, with each step asking for only the decision the visitor is ready to make.' },
    ],
    solutionIntro:
      'The Renograte experience is built around five connected features that take a visitor from curious browser to informed enquirer.',
    features: [
      {
        title: 'Renovation allowance estimator',
        body: 'An interactive estimator that gives visitors a realistic renovation cost range for a property based on its size, condition and scope — turning vague anxiety about “how much would this cost?” into a concrete starting number.',
        bullets: ['Cost ranges by scope: cosmetic, moderate, full renovation', 'Plain-language explanations of what each range covers', 'Clear labelling as estimates, not quotes'],
        placeholder: 'Add screenshot: renovation allowance estimator',
      },
      {
        title: 'Featured property showcases',
        body: 'Curated property presentations that pair current photography with renovation vision — what the property is today alongside what it could become, with honest condition notes throughout.',
        bullets: ['Before-and-vision presentation format', 'Condition notes written in plain language', 'Renovation scope suggestions per property'],
        placeholder: 'Add screenshot: featured property showcase',
      },
      {
        title: 'Property listings with potential',
        body: 'Listings that carry renovation context as first-class information: estimated allowance, scope hints and opportunity framing, so comparison shopping includes the upside.',
        bullets: ['Allowance estimates on listing cards', 'Filter by renovation scope and opportunity type', 'Saved shortlists for returning visitors'],
        placeholder: 'Add screenshot: property listings view',
      },
      {
        title: 'Audience-specific journeys',
        body: 'Entry paths tuned to who is visiting — investors see numbers first, homebuyers see lifestyle and process, partners see listing tools — all converging on the same enquiry flow.',
        bullets: ['Investor, homebuyer and partner entry paths', 'Content ordered by what each audience decides first', 'One shared, simple enquiry step'],
        placeholder: 'Add screenshot: audience entry paths',
      },
      {
        title: 'Guided enquiry flow',
        body: 'A short, low-pressure enquiry sequence that captures what the visitor wants — a viewing, an estimate review, a partner conversation — and routes it to the right follow-up.',
        bullets: ['Three enquiry intents, one simple form', 'Context carried through (property, estimate, audience)', 'Follow-up routed to the right conversation'],
        placeholder: 'Add screenshot: enquiry flow',
      },
    ],
    uxDecisions: [
      { title: 'Estimates before accounts', body: 'Visitors can explore costs and properties without signing up. Commitment is asked for only at the enquiry step, when the visitor already has something worth discussing.' },
      { title: 'Vision always labelled', body: 'Anything showing a property’s future is visually marked as vision, never mixed with current photography — so aspiration never reads as misrepresentation.' },
      { title: 'Numbers in plain language', body: 'Ranges instead of false precision, with explanations of what drives cost up or down. A first-time buyer should understand every figure on the page.' },
      { title: 'One primary action per screen', body: 'Each screen moves the visitor one step forward — estimate, explore, shortlist, enquire — instead of presenting every option at once.' },
      { title: 'Mobile-first browsing', body: 'Property discovery happens on phones. Listings, estimators and showcases are designed for small screens first, with touch-friendly controls throughout.' },
      { title: 'Trust signals near decisions', body: 'Condition notes, estimate methodology and honest scope framing sit next to the buttons they support, so confidence arrives exactly when it is needed.' },
      { title: 'Consistent opportunity framing', body: 'Every listing uses the same structure — today, potential, cost range, next step — so visitors learn to read opportunities quickly across properties.' },
    ],
    journey: [
      { title: 'Discover', body: 'Browse listings framed around opportunity, with renovation context visible from the first glance.' },
      { title: 'Estimate', body: 'Run the allowance estimator on a property that catches your eye and get a realistic cost range.' },
      { title: 'Envision', body: 'Explore the featured showcase: current condition alongside renovation vision, honestly labelled.' },
      { title: 'Enquire', body: 'Send one simple enquiry — viewing, estimate review or partner conversation — with full context attached.' },
    ],
    intendedResults: [
      { title: 'More confident browsers', body: 'Visitors who understand renovation costs engage with listings they would previously have dismissed.' },
      { title: 'Better-qualified enquiries', body: 'Enquiries arrive with property, estimate and intent attached, so follow-up starts from substance.' },
      { title: 'A repeatable listing format', body: 'The today / potential / cost / next-step structure scales to any number of properties without redesign.' },
    ],
    closingHeadline: 'Have a business idea that needs a better digital experience?',
    closingBody:
      'Renograte shows what happens when a complex decision — buying a property for its potential — is translated into a clear, honest digital journey. If your idea needs that kind of clarity, let’s talk.',
    closingCtaLabel: 'Let’s build something.',
  },
]

export const getCaseStudies = () => caseStudies
export const getCaseStudy = (slug: string) => caseStudies.find(study => study.slug === slug)
