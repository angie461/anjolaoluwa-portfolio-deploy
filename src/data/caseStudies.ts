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
const asset = (path: string) => `/projects/${path.split('/').map(encodeURIComponent).join('/')}`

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
  strategy?: { title?: string; intro?: string; pillars: CsPair[] }
  /** 5. Solution */
  solution?: { title: string; body?: string[]; image?: string; imageAlt?: string; imageCaption?: string }
  /** 6. Features and functionality */
  features?: { title?: string; intro?: string; items: CsFeature[]; audienceTitle?: string; audienceIntro?: string[]; audienceCards?: CsAudience[]; audienceNote?: string }
  /** 7. UX and design decisions */
  uxDecisions?: { eyebrow?: string; title?: string; intro?: string; items: CsPair[] }
  /** 8. User journey */
  journey?: { title?: string; intro?: string; steps: { title: string; body?: string; options?: string[] }[]; path?: string; note?: string }
  /** 9. Screenshots and visual demonstrations */
  gallery?: { title?: string; intro?: string; items: CsGalleryItem[] }
  /** 10. Results and value created (optional note is shown above the cards) */
  intendedImpact?: { eyebrow?: string; title?: string; intro?: string; note?: string; items: CsPair[]; summary?: string }
  /** 11. Closing CTA. Defaults to the standard contact CTA. */
  closing?: { headline: string; body?: string[]; ctaLabel: string; href?: string }
}

// Real Renograte screenshots. "re 9" is the homepage hero, "re 10" the full
// homepage, "re 3" the estimator, "re 11" the listings, "re 12" a property page,
// "renograte" the agents directory and "re 2" the community forum.
const renograteHero = asset('websites/re 9.jpg')

// Real captures for the automation and integration studies. These are the only
// screenshots that exist for them; no placeholder paths, no mock-ups.
const attendedMissedCall = asset('automation-workflows/missed-call-text-back.jpg')
const klaviyoFlow = asset('email-marketing/abandoned-cart/sample_16.png')
const klaviyoEmail = asset('email-marketing/abandoned-cart/sample_17.png')
const reiDashboard = asset('integrations/integrations.jpg')
const reiSettings = asset('integrations/integration.jpg')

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
    description: 'A digital experience designed to turn renovation potential into a property-selling advantage.',
    overview: {
      paragraphs: [
        'Renograte is a renovation-integrated real estate platform designed to help real estate professionals present properties differently, enabling buyers to explore the potential of a home through renovation allowances and transformation opportunities.',
        'Instead of presenting a property solely based on its current appearance and condition, the platform reframes the listing around what the property could become.',
      ],
      facts: [
        { label: 'Industry', value: 'Real Estate / PropTech' },
        { label: 'Project type', value: 'Website and digital product experience' },
        { label: 'Project focus', value: 'Website experience, UX strategy and property discovery' },
        { label: 'Primary audiences', value: 'Real estate agents, home sellers, homebuyers and contractors' },
        { label: 'Core concept', value: 'Renovation-integrated real estate' },
        { label: 'Primary objective', value: 'Communicate the platform’s value proposition and facilitate property discovery around renovation opportunities' },
      ],
    },
    challenge: {
      intro: [
        'Traditional property listings primarily focus on a property’s existing condition, price, location and features.',
        'But for properties with renovation potential, the current condition may not communicate their full value or possibilities to prospective buyers. This creates opportunities for a different approach to property presentation.',
      ],
      groups: [
        { label: 'For sellers', question: 'How do you communicate the potential of a property that may need work without making renovation the buyer’s responsibility before the sale?' },
        { label: 'For buyers', question: 'How do you better understand what a property could become before committing to a purchase?' },
        { label: 'For real estate agents', question: 'How do you differentiate listings and present renovation opportunities in a more compelling way?' },
        { label: 'For contractors', question: 'How do you connect with buyers and sellers who are actively exploring renovation opportunities?' },
      ],
      presentedAs: 'How can a real estate platform make renovation potential an integral part of the property-buying and selling experience, rather than an afterthought?',
    },
    strategy: {
      title: 'Three pillars behind the experience',
      intro: 'Rather than building another conventional property listings website, the experience was structured around a transformation-oriented approach to property discovery.',
      pillars: [
        { title: 'Property Discovery', body: 'Discover homes based on their potential, not just their present condition.' },
        { title: 'Financial Clarity', body: 'Introduce renovation allowance concepts to help buyers better understand the financial considerations and transformation opportunity associated with a property.' },
        { title: 'Connected Ecosystem', body: 'Create a platform experience that serves the different needs of agents, buyers, sellers and contractors within the renovation-integrated real estate model.' },
      ],
    },
    solution: {
      title: 'A website built around the transformation journey.',
      body: [
        'Each area of the website answers a different part of the same question: What is this property today, and what could it become?',
        'The experience brings together property discovery, renovation-related financial information, interactive exploration and audience-specific pathways to introduce visitors to the Renograte concept and encourage further engagement.',
      ],
    },
    features: {
      title: 'What the experience does',
      intro: 'Five connected parts of the experience guide visitors from understanding the concept to exploring a property opportunity.',
      items: [
        {
          title: 'Conversion-focused homepage',
          body: 'The homepage introduces the concept immediately, communicating the platform’s value proposition without requiring visitors to understand the entire business before taking action.',
          bullets: [
            'A clear positioning statement.',
            'Renovation allowance estimator entry point.',
            'Property preview functionality.',
            'Calls to action for exploring listings.',
            'Audience-specific pathways.',
          ],
          note: 'The objective was to reduce ambiguity, establish the platform’s value early and move visitors toward its core experience.',
          image: asset('websites/re 10.jpg'),
          imageAlt: 'Full Renograte homepage from hero to footer, including search, listings preview and audience sections',
          imageCaption: 'The homepage end to end: positioning, search, listings preview and audience sections.',
        },
        {
          title: 'Renovation allowance estimator',
          body: 'The estimator is positioned as one of the platform’s key interactive entry points. Rather than requiring visitors to navigate through several pages before understanding the concept, the experience introduces a calculator directly within the primary website journey.',
          bullets: [
            'Gives visitors an interactive entry point.',
            'Connects property browsing with renovation value.',
            'Encourages exploration of the renovation-integrated concept.',
            'Creates a potential lead-generation opportunity.',
          ],
          note: 'The estimator helps introduce the financial framing behind the platform’s approach to renovation-integrated property transactions.',
          image: asset('websites/re 3.jpg'),
          imageAlt: 'Renograte renovation allowance estimator comparing seller and buyer pay-at-closing options',
          imageCaption: 'The renovation allowance estimator section.',
        },
        {
          title: 'Featured property experience',
          body: 'The featured listing section introduces a more contextual property experience. Rather than presenting only a property image and leaving visitors to imagine the possibilities, the interface combines property information with renovation-related details and transformation-oriented positioning.',
          bullets: [
            'Property imagery.',
            'Entry price.',
            'Renovation allowance.',
            'Estimated transformed value.',
            'Property specifications.',
            'Renovation-oriented storytelling.',
          ],
          note: 'The design principle was to present the property as a potential transformation, not simply an existing structure.',
          image: asset('websites/re 12.jpg'),
          imageAlt: 'Renograte property page showing price, photos and property specifications',
          imageCaption: 'A property page: imagery, entry price and specifications together in one view.',
        },
        {
          title: 'Property discovery and filtering',
          body: 'The listings experience is designed to make property exploration more purposeful. The visual layout introduces property cards alongside relevant financial and property information, with category filters such as All Listings, Buyer Ready, Cosmetic Fit and Equity Play. The cards communicate property details, estimated renovation allowances and entry prices, giving users additional context as they explore available opportunities.',
          image: asset('websites/re 11.jpg'),
          imageAlt: 'Renograte MLS listings page with a map and property cards showing price and specifications',
          imageCaption: 'The listings experience: map, property cards and filters.',
        },
      ],
      audienceTitle: 'Audience-specific journeys',
      audienceIntro: [
        'One of the important structural decisions was to acknowledge that the platform serves multiple audiences, each with different motivations.',
        'The “Who Is Renograte For?” section gives each audience a clear pathway and helps visitors understand how the platform relates to their role.',
      ],
      audienceCards: [
        { title: 'Real Estate Agents', tagline: 'Sell the opportunity.', bullets: ['Differentiated listing presentation.', 'Potentially higher-value positioning.', 'Renovation-integrated selling experience.'] },
        { title: 'Contractors', tagline: 'Connect with opportunities.', bullets: ['Network opportunities.', 'Project opportunities.', 'Access to renovation-focused prospects.'] },
        { title: 'Home Sellers', tagline: 'Present potential.', bullets: ['Sell homes with renovation opportunities.', 'Explore renovation positioning.', 'Understand the platform’s selling approach.'] },
        { title: 'Home Buyers', tagline: 'See what is possible.', bullets: ['Discover renovation-ready opportunities.', 'Explore transformation potential.', 'Understand property allowances.'] },
      ],
      audienceNote: 'The experience gives each audience a clear pathway without making the homepage feel like four separate websites.',
    },
    uxDecisions: {
      eyebrow: 'UX & DESIGN DECISIONS',
      title: 'Deliberate choices, explained',
      items: [
        { title: 'Dark, immersive hero', body: 'Creates a premium real estate atmosphere and emphasizes the primary message.' },
        { title: 'Calculator near the hero', body: 'Makes the core concept interactive early in the visitor journey.' },
        { title: 'Featured property storytelling', body: 'Demonstrates how the renovation-integrated concept applies to actual property opportunities.' },
        { title: 'Structured listing cards', body: 'Makes property information easier to scan and compare during discovery.' },
        { title: 'Audience-specific sections', body: 'Helps different users understand their relationship with the platform and identify relevant next steps.' },
        { title: 'Testimonials section', body: 'Introduces a trust-building component into the website experience.' },
        { title: 'Multiple CTA pathways', body: 'Supports exploration and accommodates different visitor intentions.' },
        { title: 'Consistent visual hierarchy', body: 'Guides visitors from understanding the concept toward property exploration and engagement.' },
      ],
    },
    journey: {
      title: 'How a visitor moves through it',
      intro: 'One entry point, three natural routes forward.',
      steps: [
        { title: 'Land on Renograte', body: 'The visitor arrives and begins to understand the renovation-integrated real estate concept through the homepage positioning.' },
        { title: 'Choose an entry point', body: 'Visitors can choose to:', options: ['Explore properties.', 'Use the renovation estimator.', 'Learn how Renograte works.'] },
        { title: 'Follow the pathway', body: 'Each entry point leads into a more contextual experience. Exploring properties leads to listing details. Using the estimator introduces the renovation allowance concept. Learning how the platform works leads toward a more audience-specific explanation.' },
        { title: 'Take the next step', body: 'Each pathway presents a relevant next action or engagement opportunity based on the visitor’s interest.' },
      ],
      note: 'The journey is deliberately simple: one decision at the top, with a clear destination at the end of every route.',
    },
    gallery: {
      title: 'Screenshots and visual demonstrations',
      intro: 'Explore more views of the Renograte interface.',
      items: [
        { src: asset('websites/renograte.jpg'), alt: 'Renograte agents directory page with search and filters', caption: 'Renograte agents directory page with search and filters.' },
        { src: asset('websites/re 10.jpg'), alt: 'Full Renograte homepage with search, listings preview and audience sections', caption: 'Full homepage with search, listings preview and audience sections.' },
        { src: asset('websites/re 2.jpg'), alt: 'Renograte community forum page', caption: 'Renograte community forum page.' },
        { src: asset('websites/re 11.jpg'), alt: 'Renograte MLS listings experience with map', caption: 'MLS listings experience with map.' },
        { src: asset('websites/re 12.jpg'), alt: 'Renograte property detail page', caption: 'Property detail page.' },
        { src: asset('websites/re 3.jpg'), alt: 'Renograte renovation estimator', caption: 'Renovation estimator.' },
      ],
    },
    intendedImpact: {
      eyebrow: 'RESULTS & VALUE CREATED',
      title: 'What the experience enables',
      intro: 'While performance metrics were not available to quantify the business outcomes, the website was structured to address key challenges in communicating and exploring renovation-integrated real estate opportunities.',
      items: [
        { title: 'A differentiated property proposition', body: 'The website presents Renograte around renovation potential rather than conventional property listing information alone, helping communicate what makes its approach different.' },
        { title: 'A more interactive discovery experience', body: 'The renovation estimator and property discovery experience give visitors more ways to engage with the concept than a conventional informational website.' },
        { title: 'Clearer pathways for multiple audiences', body: 'Dedicated audience-specific messaging helps buyers, sellers, agents and contractors identify how the platform relates to their individual needs.' },
        { title: 'Property potential presented alongside property details', body: 'The listing experience brings property information, renovation allowances and transformation-oriented positioning together, providing a broader context for property exploration.' },
        { title: 'Multiple engagement opportunities', body: 'The website introduces several entry points for engagement, including property exploration, the renovation estimator, audience-specific pathways and calls to action.' },
      ],
      summary: 'The overall value: A digital experience designed to make a differentiated real estate concept easier to understand, explore and engage with.',
    },
    closing: {
      headline: 'Have a business idea that needs a better digital experience?',
      body: [
        'Renograte demonstrates how thoughtful UX strategy, structured information and purposeful digital experiences can help communicate a business model and guide users toward meaningful engagement.',
        'If your business, product or idea needs that same clarity, let’s talk.',
      ],
      ctaLabel: 'Let’s build something.',
    },
  },
  {
    slug: 'automation-workflow-builds',
    title: 'Missed Call Text-Back Automation',
    category: 'CRM & Automation',
    service: 'crm-automation',
    tags: ['CRM Automation', 'GoHighLevel', 'SMS', 'Email', 'Workflow Design'],
    heroImage: attendedMissedCall,
    heroImageAlt: 'Missed Call Text-Back workflow in GoHighLevel',
    headline: 'Turning missed calls into follow-up opportunities.',
    description: 'An automated follow-up system designed to help businesses reconnect with callers they couldn’t reach and keep potential opportunities from going unanswered.',
    overview: {
      paragraphs: [
        'A missed-call follow-up automation built in GoHighLevel to help businesses respond when an incoming call goes unanswered.',
        'The workflow combines an automated SMS response, a timed follow-up email and a task creation step to establish a structured follow-up process after a missed call.',
        'Rather than relying entirely on someone remembering to return every missed call, the system introduces an automated communication sequence and a follow-up task within the CRM.',
      ],
      facts: [
        { label: 'Industry', value: 'Business Services / Lead Management' },
        { label: 'Project type', value: 'CRM automation and workflow configuration' },
        { label: 'Project focus', value: 'Missed-call response, SMS, email and follow-up task creation' },
        { label: 'Platform', value: 'GoHighLevel' },
        { label: 'Core concept', value: 'Automated missed-call follow-up' },
        { label: 'Primary objective', value: 'Create a structured response and follow-up process when incoming calls go unanswered' },
      ],
    },
    challenge: {
      intro: [
        'When a business misses an incoming call, the caller may move on to another provider, particularly when they don’t receive a timely response.',
        'Missed calls can happen while a team is serving customers, working on projects, attending meetings or operating outside business hours.',
        'Without a structured process, follow-up often depends on someone noticing the missed call and remembering to respond.',
        'This creates several challenges.',
      ],
      groups: [
        { label: 'For the business', question: 'How do you ensure missed calls don’t go unnoticed or remain unanswered?' },
        { label: 'For potential customers', question: 'How do you know the business has received your call and intends to respond?' },
        { label: 'For the sales or service team', question: 'How do you make missed-call follow-up more consistent without adding another manual task to an already busy day?' },
      ],
      presentedAs: 'How can a business create a consistent response to missed calls without relying entirely on manual follow-up?',
    },
    strategy: {
      title: 'Three pillars behind the automation',
      intro: 'The workflow was structured around three key stages of missed-call recovery.',
      pillars: [
        { title: 'Immediate Acknowledgment', body: 'Initiate communication with the caller through an automated text message after a missed or unanswered call.' },
        { title: 'Continued Communication', body: 'Introduce a timed follow-up email to create another communication touchpoint.' },
        { title: 'Actionable Follow-up', body: 'Create a task within the CRM to support continued follow-up and provide a next step for the business.' },
      ],
    },
    solution: {
      title: 'A workflow built around the missed-call journey.',
      body: [
        'The automation connects the missed call event with a sequence of communication and follow-up actions.',
        'Rather than treating a missed call as an isolated event, the workflow establishes a response process that moves from acknowledgment to continued communication and task-based follow-up.',
      ],
      image: attendedMissedCall,
      imageAlt: 'Missed Call Text-Back workflow screenshot',
      imageCaption: 'The workflow in GoHighLevel: missed call trigger, automated SMS, five-minute wait, email follow-up and task creation.',
    },
    features: {
      title: 'What the automation does',
      intro: 'Five connected steps form the follow-up process.',
      items: [
        {
          title: 'Missed or unanswered call trigger',
          body: 'The workflow begins when a call is missed or unanswered. This trigger establishes the starting point for the automation and allows the system to respond to a specific communication event rather than relying on manual initiation.',
          bullets: ['Detects the missed-call event.', 'Initiates the workflow automatically.', 'Creates the foundation for the follow-up sequence.'],
          note: 'The objective is to turn a missed call into a defined workflow event.',
        },
        {
          title: 'Automated missed-call SMS',
          body: 'Once the workflow is triggered, an SMS action is initiated. This creates an opportunity for the business to acknowledge the caller and establish a communication touchpoint shortly after the missed call.',
          bullets: ['Automated text message delivery.', 'Trigger-based communication.', 'Immediate acknowledgment opportunity.', 'Reduced dependence on manual response initiation.'],
          note: 'The SMS is the first communication step in the workflow.',
        },
        {
          title: 'Five-minute follow-up delay',
          body: 'After the SMS action, the workflow introduces a five-minute wait. The delay separates the initial communication from the next follow-up action, allowing the sequence to progress in a defined order rather than sending every communication at once.',
          bullets: ['Defined five-minute wait.', 'Structured workflow timing.', 'Separation between communication steps.'],
          note: 'The delay makes the follow-up sequence more deliberate and structured.',
        },
        {
          title: 'Automated email follow-up',
          body: 'Following the delay, the workflow initiates a missed-call email action. This introduces a second communication channel into the follow-up process, extending the initial SMS acknowledgment into an additional touchpoint.',
          bullets: ['Automated email action.', 'Trigger-based email follow-up.', 'Multi-channel communication.', 'Structured follow-up timing.'],
          note: 'The workflow combines SMS and email rather than relying on only one communication channel.',
        },
        {
          title: 'Follow-up task creation',
          body: 'The workflow concludes its visible sequence with a task creation action. This provides a practical next step within the CRM, helping the business continue the follow-up process beyond the automated communications.',
          bullets: ['CRM task creation.', 'Follow-up accountability.', 'Additional human follow-up opportunity.', 'Connection between automation and operational action.'],
          note: 'The automation doesn’t only send messages. It also introduces a task-based action to support the next stage of engagement.',
        },
      ],
    },
    uxDecisions: {
      eyebrow: 'AUTOMATION & SYSTEM DESIGN DECISIONS',
      title: 'Deliberate choices, explained',
      items: [
        { title: 'Event-based trigger', body: 'The automation begins with a missed or unanswered call, allowing the workflow to respond to a specific event.' },
        { title: 'SMS as the first response', body: 'The workflow introduces text communication as its first follow-up action.' },
        { title: 'Five-minute delay', body: 'A defined wait creates separation between the initial SMS and the email action.' },
        { title: 'Multi-channel follow-up', body: 'The workflow combines SMS and email to create more than one communication touchpoint.' },
        { title: 'Task creation', body: 'A CRM task introduces an operational follow-up step after the automated communication sequence.' },
        { title: 'Linear workflow structure', body: 'The sequence follows a clear progression, making the automation easier to understand and maintain.' },
        { title: 'Centralized automation', body: 'The workflow is configured within GoHighLevel, connecting communication actions and follow-up tasks within the CRM environment.' },
      ],
    },
    journey: {
      title: 'How the follow-up process moves',
      intro: 'A missed call triggers a sequence designed to acknowledge, communicate and support continued follow-up.',
      steps: [
        { title: 'The call goes unanswered', body: 'A potential customer calls the business, but the call is missed or unanswered.' },
        { title: 'The system responds', body: 'The missed-call trigger initiates the automation, and an SMS action is activated.' },
        { title: 'Additional follow-up', body: 'After a five-minute delay, the workflow initiates an email follow-up.' },
        { title: 'The business receives a follow-up task', body: 'A task is created within the CRM to support further action.' },
      ],
      path: 'Missed call → SMS → 5-minute wait → Email → Task',
      note: 'The process turns a missed call into a structured communication and follow-up sequence.',
    },
    gallery: {
      title: 'Screenshots and visual demonstrations',
      intro: 'Explore the workflow configuration.',
      items: [
        { src: attendedMissedCall, alt: 'Missed Call Text-Back workflow screenshot', caption: 'The Missed Call Text-Back workflow in GoHighLevel: missed call trigger, automated SMS, five-minute wait, email follow-up and task creation.' },
      ],
    },
    intendedImpact: {
      eyebrow: 'RESULTS & VALUE CREATED',
      title: 'What the automation enables',
      intro: 'The workflow creates a structured process for responding to missed calls and supporting continued customer follow-up.',
      items: [
        { title: 'A defined response to missed calls', body: 'The workflow establishes a process that begins automatically when a call goes unanswered, reducing reliance on manual workflow initiation.' },
        { title: 'Faster communication initiation', body: 'An automated SMS action creates an opportunity to acknowledge a caller shortly after the missed-call event.' },
        { title: 'Multi-channel follow-up', body: 'The workflow introduces both SMS and email into the missed-call communication process.' },
        { title: 'Follow-up accountability', body: 'Task creation adds a practical operational step to the workflow, supporting continued follow-up beyond automated messages.' },
        { title: 'A repeatable communication process', body: 'The sequence provides a defined structure for missed-call response, making the process easier to replicate across eligible missed-call events.' },
      ],
      summary: 'The overall value: A structured missed-call response system that connects automated communication with CRM-based follow-up.',
    },
    closing: {
      headline: 'Are potential customers falling through the cracks?',
      body: ['A missed call doesn’t have to be the end of a customer conversation. Let’s build systems that help your business respond, follow up and keep opportunities moving.'],
      ctaLabel: 'Let’s build something.',
    },
  },
  {
    slug: 'abandoned-cart-emails',
    title: 'Klaviyo Abandoned Checkout Automation',
    category: 'Email Marketing',
    service: 'email-marketing',
    tags: ['E-commerce', 'Klaviyo', 'Email Marketing', 'Customer Lifecycle Automation'],
    heroImage: klaviyoFlow,
    heroImageAlt: 'Klaviyo abandoned checkout workflow screenshot',
    headline: 'Bringing abandoned checkouts back into the customer journey.',
    description: 'An automated email flow designed to re-engage shoppers who begin checkout but don’t complete their purchase, creating a structured follow-up experience based on customer behavior.',
    overview: {
      paragraphs: [
        'An abandoned checkout email automation configured in Klaviyo to follow up with shoppers who begin the checkout process but leave before completing their purchase.',
        'The workflow uses checkout behavior as its trigger, introduces a timed delay and initiates an abandoned checkout email sequence.',
        'By using behavioral triggers and automated timing, the flow creates a structured way to reconnect with shoppers after they leave checkout.',
      ],
      facts: [
        { label: 'Industry', value: 'E-commerce' },
        { label: 'Project type', value: 'Email marketing automation' },
        { label: 'Project focus', value: 'Abandoned checkout recovery and lifecycle email automation' },
        { label: 'Platform', value: 'Klaviyo' },
        { label: 'Core concept', value: 'Behavioral-triggered checkout recovery' },
        { label: 'Primary objective', value: 'Re-engage shoppers who initiate checkout but don’t complete their purchase' },
      ],
    },
    challenge: {
      intro: [
        'Not every shopper who begins checkout completes their purchase.',
        'Some shoppers leave because they need more time, become distracted, encounter uncertainty or simply don’t complete the process.',
        'Without an automated follow-up system, the business may lose the opportunity to reconnect with shoppers who have already demonstrated purchase intent.',
        'This creates several challenges.',
      ],
      groups: [
        { label: 'For the business', question: 'How do you reconnect with shoppers who have already shown interest in purchasing?' },
        { label: 'For the shopper', question: 'How do you make it easier to return to a purchase you were already considering?' },
        { label: 'For the marketing team', question: 'How do you create consistent checkout follow-up without manually identifying and contacting individual shoppers?' },
      ],
      presentedAs: 'How can an e-commerce business use customer behavior to create timely, automated follow-up that encourages shoppers to return to checkout?',
    },
    strategy: {
      title: 'Three pillars behind the automation',
      intro: 'The flow was structured around behavioral triggering, timed communication and purchase-aware enrollment logic.',
      pillars: [
        { title: 'Behavioral Triggering', body: 'Use checkout activity to initiate the automation, rather than relying on manually scheduled campaigns.' },
        { title: 'Strategic Timing', body: 'Introduce delays to create a structured follow-up sequence instead of sending messages immediately or randomly.' },
        { title: 'Purchase-Aware Automation', body: 'Use profile conditions to account for purchase activity and checkout behavior within the flow configuration.' },
      ],
    },
    solution: {
      title: 'A flow built around abandoned checkout behavior.',
      body: [
        'The automation begins when someone starts checkout and moves through a timed email follow-up sequence.',
        'The visible workflow includes a checkout trigger, a four-hour delay, the first abandoned checkout email and a subsequent twenty-hour delay.',
        'The trigger configuration also shows profile conditions intended to account for order and checkout activity during the flow.',
      ],
      image: klaviyoFlow,
      imageAlt: 'Klaviyo abandoned checkout workflow screenshot',
      imageCaption: 'The abandoned checkout flow in Klaviyo: Started Checkout trigger, four-hour wait, first email and subsequent delay.',
    },
    features: {
      title: 'What the automation does',
      intro: 'The visible portion of the workflow contains four primary components.',
      items: [
        {
          title: 'Started Checkout trigger',
          body: 'The automation begins when a shopper starts checkout. Rather than relying on a generic email campaign, the workflow uses a behavioral event to identify the point at which follow-up may be relevant.',
          bullets: ['Behavioral event trigger.', 'Checkout activity-based enrollment.', 'Automated workflow initiation.', 'Customer behavior-driven communication.'],
          note: 'The trigger allows the flow to respond to an action taken by the shopper.',
        },
        {
          title: 'Four-hour delay',
          body: 'Following the trigger, the workflow introduces a four-hour wait before the first email is sent. This creates a defined interval between the shopper’s checkout activity and the automated follow-up.',
          bullets: ['Four-hour wait.', 'Defined communication timing.', 'Structured automation sequence.', 'Separation between checkout activity and follow-up.'],
          note: 'The delay creates a timed follow-up rather than an immediate communication.',
        },
        {
          title: 'Abandoned Cart: Email 1',
          body: 'After the delay, the workflow initiates the first abandoned checkout email. The email is positioned as the initial follow-up touchpoint within the recovery sequence.',
          bullets: ['Automated email action.', 'Checkout-triggered communication.', 'Timed follow-up.', 'Customer lifecycle communication.'],
          note: 'This step creates an opportunity to reconnect with shoppers after their checkout activity.',
          image: klaviyoEmail,
          imageAlt: 'The Abandoned Cart: Email 1 template in Klaviyo',
          imageCaption: 'The Abandoned Cart: Email 1 template in Klaviyo.',
        },
        {
          title: 'Twenty-hour follow-up delay',
          body: 'Following the first email, the visible workflow introduces another wait period of twenty hours. This establishes the timing for the next stage of the automation, allowing the sequence to continue beyond the initial follow-up.',
          bullets: ['Twenty-hour delay.', 'Sequential workflow timing.', 'Follow-up sequence structure.', 'Additional communication opportunity.'],
          note: 'The visible screenshot confirms the delay, but the subsequent action is not included in the supplied image.',
        },
      ],
    },
    uxDecisions: {
      eyebrow: 'AUTOMATION & SYSTEM DESIGN DECISIONS',
      title: 'Deliberate choices, explained',
      items: [
        { title: 'Behavioral-based enrollment', body: 'The flow uses Started Checkout as its trigger, connecting automation to shopper activity.' },
        { title: 'Four-hour initial delay', body: 'The first email is scheduled after a defined delay rather than immediately following checkout activity.' },
        { title: 'Sequential communication', body: 'The flow uses timing steps to establish an organized follow-up sequence.' },
        { title: 'Purchase-aware profile conditions', body: 'The visible configuration includes profile conditions relating to order activity and checkout activity since starting the flow.' },
        { title: 'Customer lifecycle automation', body: 'The workflow is positioned within the shopper’s purchasing journey, rather than as a general marketing email.' },
        { title: 'Centralized flow management', body: 'The automation is configured within Klaviyo’s flow builder, where triggers, timing and communication actions are managed together.' },
        { title: 'Structured follow-up', body: 'The workflow creates a defined sequence around a specific customer behavior, making the recovery process more organized.' },
      ],
    },
    journey: {
      title: 'How the shopper moves through it',
      intro: 'The automation follows a checkout-based journey designed to reconnect with shoppers after they leave the purchase process.',
      steps: [
        { title: 'Start checkout', body: 'A shopper begins the checkout process.' },
        { title: 'Leave without completing the purchase', body: 'The shopper does not complete the order during the initial checkout journey.' },
        { title: 'Wait four hours', body: 'The workflow introduces a four-hour delay before the first email action.' },
        { title: 'Receive the first email', body: 'The shopper receives the abandoned checkout follow-up email.' },
        { title: 'Continue the sequence', body: 'The visible flow introduces another twenty-hour delay before its subsequent step.' },
      ],
      path: 'Started checkout → Wait 4 hours → Email 1 → Wait 20 hours → Subsequent flow step',
      note: 'The visible configuration demonstrates the first part of a structured checkout recovery sequence.',
    },
    gallery: {
      title: 'Screenshots and visual demonstrations',
      intro: 'Explore the visible flow configuration.',
      items: [
        { src: klaviyoFlow, alt: 'Klaviyo abandoned checkout flow screenshot', caption: 'The abandoned checkout flow: Started Checkout trigger, four-hour wait, first email and twenty-hour delay.' },
        { src: klaviyoEmail, alt: 'The Abandoned Cart: Email 1 template in Klaviyo', caption: 'The Abandoned Cart: Email 1 template in Klaviyo.' },
      ],
    },
    intendedImpact: {
      eyebrow: 'RESULTS & VALUE CREATED',
      title: 'What the automation enables',
      intro: 'The flow establishes a structured behavioral follow-up process for shoppers who begin checkout.',
      items: [
        { title: 'Behavior-driven follow-up', body: 'The automation responds to checkout activity, allowing communication to be initiated based on shopper behavior.' },
        { title: 'Timed customer communication', body: 'The four-hour delay creates a defined timing structure for the initial email follow-up.' },
        { title: 'A repeatable recovery process', body: 'The flow establishes an automated process that can be applied to eligible checkout events without requiring manual initiation for every shopper.' },
        { title: 'Structured customer lifecycle communication', body: 'The workflow introduces a dedicated checkout recovery journey within the broader customer communication strategy.' },
        { title: 'Continued follow-up opportunities', body: 'The additional twenty-hour delay creates a foundation for subsequent communication within the sequence.' },
      ],
      summary: 'The overall value: A behavioral-triggered email automation designed to reconnect with shoppers who leave checkout and support a more structured e-commerce follow-up strategy.',
    },
    closing: {
      headline: 'Your customer journey shouldn’t stop when a shopper leaves checkout.',
      body: ['Let’s build email automation that helps your business reconnect with customers, nurture purchase intent and create more intentional follow-up experiences.'],
      ctaLabel: 'Let’s build something.',
    },
  },
  {
    slug: 'platform-integrations',
    title: 'REI Reply CRM Integration Ecosystem',
    category: 'API & Integrations',
    service: 'integrations',
    tags: ['Real Estate Technology', 'CRM', 'Integrations', 'Systems Configuration'],
    heroImage: reiDashboard,
    heroImageAlt: 'REI Reply integrations dashboard displaying external services and connection options',
    headline: 'Bringing business tools together within a real estate CRM.',
    description: 'An integration-focused CRM experience designed to centralize access to external business tools, supporting a more connected environment for real estate operations.',
    overview: {
      paragraphs: [
        'An integration configuration and CRM systems project focused on the integrations ecosystem within REI Reply, a real estate CRM platform.',
        'The integrations dashboard provides a centralized interface for connecting external services, including Google, Facebook, QuickBooks, Stripe, Shopify, TikTok and other tools.',
        'The experience brings multiple connection pathways into the CRM settings environment, allowing users to discover and initiate integrations from one place.',
      ],
      facts: [
        { label: 'Industry', value: 'Real Estate / CRM Technology' },
        { label: 'Project type', value: 'CRM configuration and integrations' },
        { label: 'Project focus', value: 'Integration ecosystem and external account connectivity' },
        { label: 'Platform', value: 'REI Reply' },
        { label: 'Core concept', value: 'Connected CRM ecosystem' },
        { label: 'Primary objective', value: 'Provide a centralized integration experience for external business tools and services' },
      ],
    },
    challenge: {
      intro: [
        'Real estate businesses often rely on multiple tools to manage their operations.',
        'Marketing, analytics, payments, financial management, social media, e-commerce and other business functions may exist across different platforms.',
        'When these tools operate independently, businesses can encounter fragmented workflows, disconnected systems and additional administrative effort.',
        'The challenge is to create a more connected operating environment where users can discover and manage the external tools available to them through their CRM.',
      ],
      groups: [
        { label: 'For real estate professionals', question: 'How do you manage the tools your business relies on without navigating an unnecessarily fragmented digital environment?' },
        { label: 'For business operators', question: 'How do you make it easier to discover and initiate connections with external services?' },
        { label: 'For CRM users', question: 'How do you understand the available integrations and access the connection process from one centralized location?' },
      ],
      presentedAs: 'How can a real estate CRM provide a more centralized experience for connecting the external tools that support day-to-day business operations?',
    },
    strategy: {
      title: 'Three pillars behind the integration experience',
      intro: 'The integrations experience was structured around centralized access, service discovery and connection pathways.',
      pillars: [
        { title: 'Centralized Access', body: 'Bring multiple external service integrations together within the CRM’s settings environment.' },
        { title: 'Integration Discovery', body: 'Present available services in a visual interface that makes it easier for users to identify relevant integrations.' },
        { title: 'Connection Pathways', body: 'Provide connection interfaces and account-selection functionality where applicable, allowing users to initiate integrations from within the CRM environment.' },
      ],
    },
    solution: {
      title: 'An integration dashboard built around connected operations.',
      body: [
        'The integrations dashboard presents external services within a centralized CRM interface.',
        'Rather than requiring users to search for integration options across separate settings areas, the interface provides a visual overview of available connections.',
        'The dashboard includes services across analytics, business profiles, social platforms, payments, financial management, e-commerce and specialist software.',
      ],
      image: reiSettings,
      imageAlt: 'REI Reply integrations settings with the Google account connected and analytics and business profile selection fields',
      imageCaption: 'The integrations settings screen: Google account connected, with analytics and business profile selection fields.',
    },
    features: {
      title: 'What the integration experience provides',
      intro: 'The dashboard brings together multiple external services within the CRM environment.',
      items: [
        {
          title: 'Google account and analytics integration',
          body: 'The Google integration interface includes account and analytics property selection options. The configuration interface presents Google account connection functionality alongside analytics account and property selection fields.',
          bullets: ['Google account connection interface.', 'Analytics account selection.', 'Property selection.', 'Additional account connection option.'],
          note: 'The interface supports the setup pathway for Google-related integration functionality.',
          image: reiSettings,
          imageAlt: 'REI Reply Google integration panel',
          imageCaption: 'Google account and analytics selection interface.',
        },
        {
          title: 'Google Business Profile integration',
          body: 'The dashboard includes a Google My Business integration card. The interface provides a pathway for users to select a Google Business profile as part of the integration process.',
          bullets: ['Google Business Profile integration entry point.', 'Business profile selection interface.', 'Centralized access from the integrations dashboard.'],
          note: 'The integration card provides a dedicated connection pathway for the business profile service.',
        },
        {
          title: 'Facebook and Instagram connectivity',
          body: 'The integrations dashboard includes a Facebook account connection interface and guidance relating to Instagram Direct Messages. The visible interface indicates that Instagram DM functionality requires an Instagram account associated with a Facebook Page.',
          bullets: ['Facebook account connection.', 'Instagram-related integration guidance.', 'Social platform connection entry point.', 'Account-related requirements displayed within the interface.'],
          note: 'The interface introduces social platform connectivity within the CRM’s integrations environment.',
        },
        {
          title: 'QuickBooks integration',
          body: 'The dashboard includes a QuickBooks integration card with a connection interface. The integration entry point provides access to the QuickBooks account connection process from within the CRM environment.',
          bullets: ['QuickBooks integration entry point.', 'Account connection interface.', 'Centralized integration discovery.'],
          note: 'This makes the financial software integration visible within the wider CRM ecosystem.',
        },
        {
          title: 'Clio integration',
          body: 'The dashboard also displays a Clio integration card. The interface provides a connection entry point for the service within the integrations dashboard.',
          bullets: ['Clio integration entry point.', 'Connection interface.', 'Centralized access to available integrations.'],
          note: 'The inclusion of specialist software within the dashboard demonstrates the range of external tools represented in the CRM’s integration ecosystem.',
        },
        {
          title: 'Stripe integration',
          body: 'The dashboard includes a Stripe integration entry point. The visible interface references payment integration management and directs users toward the integration setup pathway.',
          bullets: ['Stripe integration entry point.', 'Payment integration management access.', 'Centralized setup pathway.'],
          note: 'The interface places payment-related integration functionality alongside other business services.',
        },
        {
          title: 'Shopify integration',
          body: 'The dashboard includes a Shopify integration card with a connection interface and supporting setup guidance. The visible interface references the creation of a custom app within Shopify as part of the connection process.',
          bullets: ['Shopify integration entry point.', 'Connection interface.', 'Custom-app setup guidance.'],
          note: 'The integration interface presents the connection pathway and relevant setup context to the user.',
        },
        {
          title: 'TikTok integration',
          body: 'The dashboard includes a TikTok integration card. The interface provides a connection pathway and references TikTok lead generation, including the use of leads generated through TikTok advertising.',
          bullets: ['TikTok account connection entry point.', 'Lead-generation context.', 'Integration setup pathway.'],
          note: 'The interface introduces TikTok-related connectivity within the CRM’s broader integrations environment.',
        },
      ],
    },
    uxDecisions: {
      eyebrow: 'UX & SYSTEM DESIGN DECISIONS',
      title: 'Deliberate choices, explained',
      items: [
        { title: 'Centralized integrations dashboard', body: 'Presents multiple external services within one settings environment.' },
        { title: 'Visual integration cards', body: 'Makes the available integration options easier to identify and scan.' },
        { title: 'Service-specific connection pathways', body: 'Each integration has its own connection interface or entry point.' },
        { title: 'Account selection where applicable', body: 'The Google interface includes account and property selection, providing a more contextual setup experience.' },
        { title: 'Setup guidance', body: 'The Shopify and social integration interfaces display guidance relating to connection requirements.' },
        { title: 'Diverse integration ecosystem', body: 'The dashboard includes tools across analytics, business profiles, social platforms, payments, financial management, e-commerce and specialist software.' },
        { title: 'Consistent interface structure', body: 'The integrations are presented within a common dashboard layout, helping maintain a consistent discovery experience.' },
        { title: 'Centralized configuration environment', body: 'Users can explore available integrations from within the CRM settings rather than needing to discover each integration entry point separately.' },
      ],
    },
    journey: {
      title: 'How a user moves through the integration experience',
      intro: 'A centralized entry point, followed by a service-specific connection pathway.',
      steps: [
        { title: 'Access the integrations dashboard', body: 'The user navigates to the integrations section within the CRM settings.' },
        { title: 'Explore available services', body: 'The dashboard presents multiple external services across different business functions.' },
        { title: 'Select an integration', body: 'The user selects the relevant service based on their business needs.' },
        { title: 'Initiate the connection', body: 'The integration card provides a connection entry point, selection interface or setup guidance where applicable.' },
        { title: 'Complete the service-specific setup', body: 'The user proceeds through the connection process associated with the selected service.' },
      ],
      path: 'Access integrations → Explore services → Select integration → Initiate connection → Complete setup',
      note: 'The journey is designed to make integration discovery and setup more centralized and accessible within the CRM environment.',
    },
    gallery: {
      title: 'Screenshots and visual demonstrations',
      intro: 'Explore the integrations dashboard.',
      items: [
        { src: reiDashboard, alt: 'REI Reply integrations dashboard', caption: 'The integrations dashboard within REI Reply, displaying external services and connection options.' },
        { src: reiSettings, alt: 'REI Reply integrations settings screen', caption: 'The integrations settings screen, with the Google account connected.' },
      ],
    },
    intendedImpact: {
      eyebrow: 'RESULTS & VALUE CREATED',
      title: 'What the integration experience enables',
      intro: 'The integrations dashboard provides a centralized interface for discovering external services and accessing their connection pathways.',
      items: [
        { title: 'Centralized integration discovery', body: 'Multiple external services are presented within one CRM settings environment, making available integrations easier to discover.' },
        { title: 'A broader connected-tool ecosystem', body: 'The dashboard brings together integrations across different business functions, including analytics, social media, financial tools, payments and e-commerce.' },
        { title: 'Easier access to connection pathways', body: 'Users can access service-specific connection interfaces from within the CRM’s integrations dashboard.' },
        { title: 'More contextual setup experiences', body: 'Where applicable, the integration interfaces provide account-selection functionality or supporting setup guidance.' },
        { title: 'A consistent integration experience', body: 'External services are presented within a common dashboard layout, creating a consistent interface for exploring integrations.' },
      ],
      summary: 'The overall value: A centralized integrations experience that helps users discover external tools and initiate connections within their CRM environment.',
    },
    closing: {
      headline: 'Your business tools should work together.',
      body: ['Let’s build connected systems that help your business simplify operations, improve workflows and make better use of the tools it already relies on.'],
      ctaLabel: 'Let’s build something.',
    },
  },
]

export const getCaseStudies = () => caseStudies

export const getCaseStudy = (slug: string) => caseStudies.find(study => study.slug === slug)
