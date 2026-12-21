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
  {
    slug: 'client-portal-for-service-businesses',
    title: 'Client Portal for Service Businesses: Do You Need One?',
    excerpt: 'What a client portal for service businesses actually does, the signs you need one, and how to choose between ready-made portal software and a custom build.',
    date: '2026-12-15',
    category: 'Client Portals',
    readingTime: '7 min read',
    tags: ['client portal', 'client portal software', 'service business', 'client onboarding', 'custom client portal'],
    draft: false,
    content: [
      { type: 'paragraph', text: 'A client portal for service businesses is a private, secure page where each client logs in to see everything about their work with you: project status, files, invoices, messages and next steps. You need one once clients regularly ask you for updates, documents get lost in email threads, or more than one person on your team has to answer the same client questions. If none of that is happening yet, you probably do not need one.' },
      { type: 'paragraph', text: 'I build CRMs, automations, dashboards and client portals for small businesses, and this is one of the questions owners ask me most. Here is how I think about it, including when a portal is a waste of money.' },
      { type: 'heading', text: 'What is a client portal?' },
      { type: 'paragraph', text: 'A client portal is a members-only area, usually reached from your website or a link in your emails, where clients sign in and find the information that relates to them. Instead of you sending updates one by one, the client checks the portal when it suits them.' },
      { type: 'paragraph', text: 'What goes inside depends on the business, but most portals include some of these:' },
      { type: 'list', items: ['Project or job status, such as booked, in progress, waiting on the client, or complete.', 'Files and documents, like contracts, proposals, reports and deliverables.', 'Forms and checklists the client needs to fill in, such as onboarding questions.', 'Invoices, payment history and a way to pay.', 'Messages or a request form, so questions stay in one place instead of scattered across email and text.', 'Bookings, so clients can schedule their next appointment or call.'] },
      { type: 'paragraph', text: 'The important difference from email is that a portal shows the current state of things. An email tells the client what was true when you sent it. A portal tells them what is true now.' },
      { type: 'heading', text: 'Does a service business really need a client portal?' },
      { type: 'paragraph', text: 'Not always. Many service businesses run perfectly well on email, a shared folder and a good CRM. A portal starts to pay off when the same small tasks keep eating your time. These are the signs I look for:' },
      { type: 'list', items: ['Clients ask where things stand. If you answer several “any update?” messages a week, a status page answers them for you.', 'Documents get lost. You send the same contract or form twice because it is buried in an old email thread.', 'Onboarding is slow. New clients take days to return forms and files because they do not know what is still missing.', 'Several people talk to the same client. When your assistant, your project lead and you all reply to one client, details slip and answers conflict.', 'Chasing payments takes real time. Clients misplace invoices or are not sure what they still owe.', 'Your service looks more polished than your process. You charge premium prices, but the client experience is a string of emails and attachments.'] },
      { type: 'paragraph', text: 'If two or three of these sound familiar, a portal is worth a serious look. If you see only one, a better email template or a shared folder may solve it for much less.' },
      { type: 'heading', text: 'What a client portal does well (and what it does not)' },
      { type: 'paragraph', text: 'A portal is good at giving clients self-service access to information you would otherwise send by hand. It cuts down on repeated questions, keeps files in one place and makes your business look organized.' },
      { type: 'paragraph', text: 'It does not replace talking to your clients. Some people will never log in, however good the portal is. Others want a phone call when something important happens. I always keep the important moments, like a delay or a change in scope, as a direct message from a person, with the portal as the record.' },
      { type: 'callout', text: 'A useful test: list the five questions clients ask you most often. If a portal page could answer at least three of them, it will likely save you time.' },
      { type: 'heading', text: 'Client portal examples by industry' },
      { type: 'paragraph', text: 'Here is how a portal tends to look in the kinds of businesses I work with:' },
      { type: 'list', items: ['Real estate investors and agents: offer and deal status, signed documents, inspection reports and closing checklists in one place for buyers, sellers or private lenders.', 'Coaches and consultants: session bookings, worksheets, recordings, action items and course material for each client.', 'Roofing and home improvement: job stage, photos, estimates, change orders, warranty documents and the final invoice.', 'Medical and wellness practices: appointment booking, intake forms and aftercare instructions, set up with whatever privacy rules apply to the practice.', 'Marketing agencies: reports, content for approval, campaign calendars and request forms.'] },
      { type: 'heading', text: 'Off-the-shelf client portal software or a custom portal?' },
      { type: 'paragraph', text: 'There are three common routes, and the right one depends on how standard your process is.' },
      { type: 'list', items: ['Use the portal built into a tool you already have. Many CRMs and booking or invoicing platforms include a basic client area. If yours does, start there before buying anything new.', 'Buy dedicated client portal software. These products are quick to set up and cover the common needs well, but you adapt your process to how they work, and you pay for each user or client.', 'Build a custom portal. A custom portal fits your exact process and connects to the tools you already use, such as your CRM, payment system and forms. It takes more planning, but you are not paying for features you never use or forcing clients through screens that do not fit.'] },
      { type: 'paragraph', text: 'My honest advice is to start with the simplest option that covers your top three client questions. A custom build makes sense when your process has steps no off-the-shelf product handles, or when you need the portal to pull data from several systems at once.' },
      { type: 'heading', text: 'What a client portal should connect to' },
      { type: 'paragraph', text: 'A portal that someone has to update by hand soon falls out of date, and an out-of-date portal is worse than none, because clients stop trusting it. The portal should read from the systems where the work already happens.' },
      { type: 'list', items: ['Your CRM, such as GoHighLevel or HubSpot, for the client record and project or deal stage.', 'Your forms and onboarding tools, so submitted answers and files appear automatically.', 'Your payment or invoicing tool, so balances and receipts are always current.', 'Your calendar, so upcoming sessions or visits show up without extra work.'] },
      { type: 'paragraph', text: 'The connections are usually built with integrations or automation tools such as Make, Zapier or n8n. When a job moves to the next stage in your CRM, the portal updates on its own, and the client can get a short notification.' },
      { type: 'heading', text: 'How to plan a client portal without overbuilding it' },
      { type: 'paragraph', text: 'Most portal projects that go wrong try to do everything on day one. A smaller start works better:' },
      { type: 'list', items: ['Write down the questions clients ask you most, and the documents you send most often.', 'Map the stages a client moves through, from signing up to finishing.', 'Decide what each client should see at each stage, and what should stay internal.', 'Check where that information lives today and fix any gaps, such as stages nobody updates.', 'Launch with the basics for a few clients, ask them what is confusing, then add features.'] },
      { type: 'paragraph', text: 'Say you onboard eight new clients a month and each one needs a contract, a questionnaire and a kickoff call. A simple portal that shows those three items with a clear done or not done status can replace a lot of reminder emails. That is a made-up example, but it is a typical first version, and it is often enough.' },
      { type: 'heading', text: 'Common client portal mistakes' },
      { type: 'list', items: ['Building it before the process is clear. A portal makes a messy process visible, it does not fix it.', 'Showing too much. Clients need their next step, not your internal notes.', 'Relying on manual updates. If staff must remember to update the portal, it will drift out of date.', 'Forgetting mobile. Many clients will open it on their phone.', 'Skipping access and privacy. Each client should see only their own information, and sensitive files need proper permissions.'] },
      { type: 'heading', text: 'FAQ: client portals for service businesses' },
      { type: 'heading', text: 'What is the difference between a client portal and a CRM?' },
      { type: 'paragraph', text: 'A CRM is your internal system for managing contacts, deals and follow-up. A client portal is the outward-facing view your clients use. Many portals read from the CRM, so the CRM holds the data and the portal shows the part each client is allowed to see.' },
      { type: 'heading', text: 'Are client portals secure?' },
      { type: 'paragraph', text: 'They can be, if they are set up properly. Each client needs their own login, they should only see their own records, and sensitive documents need the right access settings. Ask any provider how they handle logins, permissions and data storage before you commit.' },
      { type: 'heading', text: 'How much does a client portal cost?' },
      { type: 'paragraph', text: 'It varies widely. A portal built into a tool you already pay for may cost nothing extra, dedicated software usually charges a monthly fee, and a custom portal is a one-off build plus upkeep. The better question is how much time it will save you and your team each month.' },
      { type: 'heading', text: 'Will my clients actually use a client portal?' },
      { type: 'paragraph', text: 'Most will if it answers their questions faster than emailing you. Point clients to it in your onboarding, link to it from your emails and keep it current. If it is ever out of date, people go back to emailing.' },
      { type: 'heading', text: 'Thinking about a portal for your business?' },
      { type: 'paragraph', text: 'If you are not sure whether a client portal would pay off, I am happy to look at how you work with clients today and tell you honestly whether you need one, and which route makes sense. Get in touch or book a discovery call and we can talk it through.' },
    ],
  },
  {
    slug: 'speed-to-lead-automation',
    title: 'Speed to Lead Automation: Reply to New Leads Fast',
    excerpt: 'Speed to lead automation for small businesses: how to reply to every new enquiry in minutes, the workflow to build, and the mistakes that cost you jobs.',
    date: '2026-12-17',
    category: 'Automation',
    readingTime: '6 min read',
    tags: ['speed to lead', 'lead follow-up', 'automation', 'crm', 'small business'],
    draft: false,
    content: [
      { type: 'paragraph', text: 'Speed to lead automation means setting up your systems so every new enquiry gets a reply within minutes, even when you are on a job, in a meeting or asleep. The automation sends an instant first response, tells the right person a new lead has arrived, and raises an alert if nobody follows up. You still talk to the customer yourself. The automation just makes sure they are never left waiting in silence.' },
      { type: 'paragraph', text: 'I build CRMs and follow-up automations for small businesses, and this is one of the first workflows I set up. It is simple, it does not need a big budget, and it fixes a problem most owners do not realize they have until they measure it.' },
      { type: 'heading', text: 'What is speed to lead?' },
      { type: 'paragraph', text: 'Speed to lead is the time between a person contacting your business and someone giving them a real reply. If a form is submitted at 10:00 and you respond at 10:08, your speed to lead is eight minutes. If you respond the next morning, it is closer to a day.' },
      { type: 'paragraph', text: 'It applies to every way people reach you: website forms, missed calls, text messages, ads, social media messages and email enquiries.' },
      { type: 'heading', text: 'Why does speed to lead matter for small businesses?' },
      { type: 'paragraph', text: 'Someone who fills in a form is usually comparing several options at that moment. They have your page open in one tab and a competitor’s in another. The business that answers first is often the one that gets the conversation, because the customer’s attention moves on quickly.' },
      { type: 'paragraph', text: 'Small businesses are especially exposed. You are the person doing the work, so new enquiries arrive while your hands are full. Nobody is ignoring the customer on purpose. The lead simply sits in an inbox until you get a gap.' },
      { type: 'paragraph', text: 'Many vendors publish statistics about response times, and the numbers vary a lot depending on who is selling what. I would not build a decision on any single figure. The direction is consistent, though: quicker replies win more conversations. The most useful number is your own, which is why the next step is to measure it.' },
      { type: 'heading', text: 'How fast do you actually respond? Measure it first' },
      { type: 'paragraph', text: 'Before you automate anything, find out where you are. Take your last 20 enquiries and write down two times for each: when the lead came in and when you first replied. Work out the gap for each one, then look at the slowest few.' },
      { type: 'list', items: ['Which leads waited longest? Evenings, weekends and busy days are common culprits.', 'Did any never get a reply at all?', 'Where did the slow ones come from: the website form, calls, messages or ads?'] },
      { type: 'paragraph', text: 'Most owners are surprised by this exercise. It also gives you a baseline, so in a month you can see whether the automation is working.' },
      { type: 'heading', text: 'The speed to lead workflow I build for clients' },
      { type: 'paragraph', text: 'A good speed to lead automation has eight parts. You can build it inside a CRM such as GoHighLevel or HubSpot, and use a tool like Make, Zapier or n8n to connect anything the CRM cannot reach on its own.' },
      { type: 'list', items: ['Capture every lead in one place. Website forms, ad forms, missed calls and messages should all create a contact in your CRM. If leads are scattered across inboxes, the rest of the workflow cannot work.', 'Send an instant first reply. A text or email goes out within a minute, confirming you received their enquiry and saying when they will hear from a person.', 'Assign an owner. Each lead is given to one named person, so nobody assumes someone else has it.', 'Alert that person. They get a notification on their phone with the lead’s name, what they asked about and how to reach them.', 'Escalate if nobody acts. If the lead is still untouched after a set time, say 15 minutes during working hours, the alert goes to a second person or comes back to you.', 'Handle after-hours leads. Outside working hours the first reply says when you will respond, and the lead is flagged first thing in the morning.', 'Follow up automatically. If the lead does not reply, a short sequence of messages continues over the next few days.', 'Stop when they respond. As soon as the customer answers, the automated messages pause so they never receive a robotic reply in the middle of a real conversation.'] },
      { type: 'heading', text: 'What should the automatic first reply say?' },
      { type: 'paragraph', text: 'The first reply has one job: to show the person that their message arrived and that a human is on it. Keep it short, warm and specific.' },
      { type: 'list', items: ['Use their name and mention what they enquired about.', 'Say who they will hear from and roughly when.', 'Offer one easy next step, such as a link to book a call or a quick question that helps you prepare.', 'Write it the way you would speak. Avoid corporate wording and long paragraphs.'] },
      { type: 'paragraph', text: 'Do not pretend the message is personal if it is automatic, and do not make promises you cannot keep, such as a quote or a price. Its job is to acknowledge, not to sell.' },
      { type: 'heading', text: 'Say you get 30 enquiries a month: what changes?' },
      { type: 'paragraph', text: 'Here is a made-up example to show the effect. Say your business receives 30 enquiries a month, and a third of them arrive in the evening or at weekends. Without automation, those ten leads wait until you are next at your desk. Some of them will have already spoken to someone else.' },
      { type: 'paragraph', text: 'With the workflow above, each of those ten gets a reply within a minute, a clear expectation of when you will call, and a task waiting for you in the morning. You have not added any working hours. You have just removed the silence.' },
      { type: 'paragraph', text: 'The other benefit is visibility. Because every lead is tracked, you can see how quickly each one was handled and which ones slipped, which is the kind of number a simple dashboard can show you every week.' },
      { type: 'heading', text: 'Common mistakes with lead follow-up automation' },
      { type: 'list', items: ['Automating before capturing leads in one place. The workflow only sees leads that reach the CRM.', 'Making the automatic reply too long or too salesy. People read it on their phone, usually in a few seconds.', 'No owner and no escalation. An alert nobody is responsible for is just another notification.', 'Letting automations keep running after the customer replies. This is the fastest way to look careless.', 'Never testing it. Submit your own form, call your own number and send yourself a message to check that every step fires.', 'Setting it up once and forgetting it. Check it every few months, because forms, phone numbers and team members change.'] },
      { type: 'heading', text: 'How to get started this week' },
      { type: 'paragraph', text: 'You do not need to build all eight parts at once. A sensible order is:' },
      { type: 'list', items: ['Measure your current response time on the last 20 leads.', 'Make sure every lead source creates a contact in one CRM.', 'Set up the instant first reply and the alert to your phone.', 'Add the escalation rule and the after-hours message.', 'Review the response times after a month and adjust.'] },
      { type: 'paragraph', text: 'Even the first three steps usually make a noticeable difference, and each one is useful on its own.' },
      { type: 'heading', text: 'FAQ: speed to lead automation' },
      { type: 'heading', text: 'What is a good speed to lead?' },
      { type: 'paragraph', text: 'There is no single magic number, and published figures vary. The general goal is to reply within minutes rather than hours. Aim for an instant automated acknowledgement, with a personal reply as soon as a person can manage it.' },
      { type: 'heading', text: 'Is an automated reply as good as a personal one?' },
      { type: 'paragraph', text: 'No, and it is not meant to replace one. The automated message buys you time and reassures the customer. The personal reply is what builds trust, so the automation should always lead to a real conversation.' },
      { type: 'heading', text: 'Do I need a CRM for speed to lead automation?' },
      { type: 'paragraph', text: 'A CRM makes it much easier because it holds your leads, owners and follow-up in one place. You can build a basic version with a form tool and email automation, but it becomes harder to track and escalate leads as you grow.' },
      { type: 'heading', text: 'What tools can automate lead follow-up?' },
      { type: 'paragraph', text: 'CRMs such as GoHighLevel and HubSpot include workflows for instant replies, alerts and follow-up sequences. Tools like Make, Zapier and n8n can connect forms, calendars and messaging apps that your CRM does not cover directly.' },
      { type: 'heading', text: 'Want a hand setting this up?' },
      { type: 'paragraph', text: 'If new enquiries are waiting too long in your business, I can look at how leads reach you today and show you where the gaps are. Get in touch or book a discovery call and we can talk it through.' },
    ],
  },
  {
    slug: 'custom-internal-tools-vs-off-the-shelf-software',
    title: 'Custom Internal Tools vs Off-the-Shelf Software',
    excerpt: 'Custom internal tools vs off-the-shelf software: how small businesses can decide when to build, when to buy, and the middle path that often works best.',
    date: '2026-12-21',
    category: 'Internal Tools',
    readingTime: '7 min read',
    tags: ['internal tools', 'custom software', 'off-the-shelf software', 'build vs buy', 'small business'],
    draft: false,
    content: [
      { type: 'paragraph', text: 'Buy off-the-shelf software when your process is common and the tool already handles it. Build custom internal tools when your process is what makes your business different, or when you are paying for several subscriptions that still leave the same gap. For most small businesses the best answer sits in the middle: buy a solid platform, then add a small custom layer for the one thing it cannot do. That is how I approach custom internal tools vs off-the-shelf software with clients.' },
      { type: 'paragraph', text: 'I build dashboards, client portals, CRMs and automations for small businesses, so I have a stake in this question. That is why I will tell you plainly when I think you should not build anything.' },
      { type: 'heading', text: 'What is the difference between custom internal tools and off-the-shelf software?' },
      { type: 'paragraph', text: 'Off-the-shelf software is a product built for many businesses at once: a CRM, an accounting package, a project board, a scheduling app. You pay a subscription, you get the features the vendor decided on, and you adapt your process to fit.' },
      { type: 'paragraph', text: 'A custom internal tool is built around how your business actually works. It might be a dashboard that pulls numbers from three systems, a client portal where customers check their project status, or a simple admin screen that replaces a messy spreadsheet. Only your team uses it, and it does exactly what you need and little else.' },
      { type: 'paragraph', text: 'The difference is not quality. It is who bends. With off-the-shelf software, your business bends to the tool. With a custom tool, the tool bends to your business.' },
      { type: 'heading', text: 'When does off-the-shelf software win?' },
      { type: 'paragraph', text: 'Ready-made software is the right call more often than people in my line of work like to admit. It usually wins when:' },
      { type: 'list', items: ['The problem is common. Invoicing, payroll, email marketing, booking and basic project tracking have been solved many times over, and the existing products are mature.', 'You need it working this week. Signing up is faster than building anything.', 'You do not have anyone to look after a custom tool. Software needs someone responsible for fixing it when it breaks.', 'The vendor handles security, updates and backups, and you would rather not take that on yourself.', 'Your process is flexible enough to adapt without costing you anything real.'] },
      { type: 'paragraph', text: 'If a product covers about 90 percent of what you need and the missing part is a minor annoyance, buy it and live with the gap. Building something to save a few clicks is rarely worth it.' },
      { type: 'heading', text: 'When do custom internal tools make sense?' },
      { type: 'paragraph', text: 'Custom becomes worth considering when the cost of bending to the software starts to show up in your day. These are the signs I look for:' },
      { type: 'list', items: ['You keep working around the tool. Staff copy data between systems by hand, keep a shadow spreadsheet, or use a note on the side to track what the software cannot.', 'Your process is your advantage. If how you quote, schedule or deliver is what sets you apart, forcing it into a generic template can flatten that.', 'You are stacking subscriptions. Three or four tools, each doing a slice of the job, with someone stitching them together every week.', 'You need one view that no product gives you. For example, leads from your CRM, emails from your marketing platform and payments from your billing tool, all on one screen.', 'Customers need access to something specific, such as project progress or documents, and no off-the-shelf portal fits your service.'] },
      { type: 'paragraph', text: 'Notice that none of these says “the software is bad.” They say the software is fine but the fit is not.' },
      { type: 'heading', text: 'What are the real costs on each side?' },
      { type: 'paragraph', text: 'Most comparisons stop at the price tag, and that is where the mistakes start. I would look at four costs on each side.' },
      { type: 'list', items: ['Off-the-shelf: the subscription, which often grows with every user you add; the time your team spends on workarounds; the time to learn it; and the cost of switching later if you outgrow it.', 'Custom: the build itself; hosting and any services it depends on; time from your team to explain what they need; and ongoing maintenance, because a tool that nobody updates eventually stops working.'] },
      { type: 'paragraph', text: 'I will not quote you a number here, because costs depend on scope and on who does the work. What I can tell you is that custom tools tend to be cheaper to start small than people expect, and more expensive to neglect than they expect. A narrow tool that does one job is a very different project from a full system that tries to replace everything.' },
      { type: 'heading', text: 'Is there a middle path between building and buying?' },
      { type: 'paragraph', text: 'Yes, and it is the one I recommend most often. Instead of choosing one side, you split the problem:' },
      { type: 'list', items: ['Buy the foundation. Use a CRM such as GoHighLevel or HubSpot for contacts, pipelines and messaging. Do not rebuild what these platforms do well.', 'Configure before you code. Most gaps can be closed with custom fields, pipelines and workflows inside the platform you already pay for.', 'Connect the pieces. Tools like Make, Zapier or n8n can move data between systems without any custom software.', 'Build only the missing layer. If you still need a dashboard, a portal or an admin screen, build just that, and let it read from the platforms you already use.'] },
      { type: 'paragraph', text: 'This keeps the risky parts, such as security and core features, with the vendor, and spends your build budget only on what makes your business different.' },
      { type: 'heading', text: 'A six-question test to decide' },
      { type: 'paragraph', text: 'Run your situation through these questions. Be honest, and answer for how things work today, not how you wish they worked.' },
      { type: 'list', items: ['Does a mainstream product do at least most of this job? If yes, lean toward buying.', 'Could configuring or connecting tools we already pay for close the gap? If yes, do that first.', 'Is the process itself part of what customers choose us for? If yes, lean toward custom.', 'How often does this task happen, and how many people does it affect? A daily problem for the whole team deserves more attention than a monthly one for one person.', 'Who will own the tool after it is built? If nobody, do not build it yet.', 'What happens if it breaks for a day? Tools the business cannot run without need more care and a backup plan.'] },
      { type: 'paragraph', text: 'If most answers point to buying, buy. If they split, take the middle path. If most point to custom, you have a reasonable case, and the next step is to scope it narrowly.' },
      { type: 'heading', text: 'Say you run a home services company: what would I suggest?' },
      { type: 'paragraph', text: 'Here is a made-up example. Imagine a company that takes requests through a website form and phone calls, schedules work in one app, sends quotes from another, and tracks payments in a third. The owner spends every Monday copying numbers into a spreadsheet to see which leads turned into paid jobs.' },
      { type: 'paragraph', text: 'I would not start by building a new system. I would first check whether the CRM can hold the job stage and value, and whether an automation can pass payment status back into it. If that works, a single dashboard reading from the CRM would replace the Monday spreadsheet. The custom part is small: one screen. Everything else stays bought.' },
      { type: 'heading', text: 'Common mistakes in the build vs buy decision' },
      { type: 'list', items: ['Building before you have tried configuring. Many “missing features” are one setting away.', 'Replacing a whole product to fix one annoyance. Build the gap, not the platform.', 'Starting with a big scope. A first version that does one job well is easier to finish, test and trust.', 'Ignoring maintenance. Decide who looks after the tool, and where its code and data live, before you build it.', 'Choosing custom for pride or off-the-shelf out of habit. The right answer is whichever costs less over the next few years, in money and in your team’s attention.'] },
      { type: 'heading', text: 'How to decide this week' },
      { type: 'list', items: ['List the tools you pay for and the jobs each one does.', 'Write down the three tasks your team does by hand or double-enters.', 'For each, check whether configuration or an automation could fix it.', 'Pick the single most painful gap that remains and describe it in two sentences.', 'Only then ask what a small custom tool for that gap would need to do.'] },
      { type: 'paragraph', text: 'Even if you never build anything, this exercise usually shows you subscriptions you can drop and processes you can simplify.' },
      { type: 'heading', text: 'FAQ: custom internal tools vs off-the-shelf software' },
      { type: 'heading', text: 'Is custom software always more expensive than off-the-shelf?' },
      { type: 'paragraph', text: 'Not always. Off-the-shelf software looks cheaper on day one, but subscriptions recur, grow with your team and often need extra tools to fill gaps. Custom software costs more up front and needs maintenance. Compare the total over a few years, not the first invoice.' },
      { type: 'heading', text: 'Can a small business build its own internal tools?' },
      { type: 'paragraph', text: 'Yes. Small, focused tools such as a dashboard, a portal or an admin screen are realistic for small businesses, especially when they read data from systems you already use. Larger systems that try to replace your CRM or accounting are rarely a good place to start.' },
      { type: 'heading', text: 'What if I outgrow the off-the-shelf tool?' },
      { type: 'paragraph', text: 'It is common, and it is a good problem to have. Keep your data exportable, avoid locking important processes inside features you cannot move, and you will have options when the time comes.' },
      { type: 'heading', text: 'Do I need a developer to connect my existing tools?' },
      { type: 'paragraph', text: 'Often not. Make, Zapier and n8n connect many tools without code, and CRMs include their own workflows. A developer becomes useful when you need a custom screen, a portal or logic that no-code tools cannot handle.' },
      { type: 'heading', text: 'Not sure which way to go?' },
      { type: 'paragraph', text: 'If you are weighing up a purchase or wondering whether a tool you pay for could do more, I am happy to look at your setup and give you an honest view, including when the answer is to buy. Get in touch or book a discovery call and we can talk it through.' },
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
