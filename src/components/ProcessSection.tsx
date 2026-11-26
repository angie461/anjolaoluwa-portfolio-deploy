import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const steps = [
  {
    title: "Let's talk about your business",
    text: "We'll start with a conversation about your business, goals, challenges and what you're looking to accomplish. Whether you already know what you need or need help figuring it out, this is where we begin.",
  },
  {
    title: 'Discovery & strategy',
    text: "I'll take a closer look at your existing processes, tools, workflows and requirements to understand what's working, what's broken and where opportunities for improvement exist.",
  },
  {
    title: 'Your project roadmap',
    text: "I'll outline the recommended solution, project scope, deliverables, timeline and investment. You'll know what we're building, how we'll approach it and what to expect before we get started.",
  },
  {
    title: 'Onboarding & setup',
    text: "Once we're ready to proceed, I'll gather the information, assets, access and resources required for the project. We'll get everything in place to ensure a smooth start.",
  },
  {
    title: 'Build, integrate & refine',
    text: "I'll work on bringing your solution to life, whether it's a website, CRM, automation, integration, application or digital system. I'll keep you updated throughout the process and incorporate feedback where applicable.",
  },
  {
    title: 'Testing & delivery',
    text: "I'll test the solution, check functionality and make necessary adjustments before delivery. You'll receive the completed project, relevant documentation and guidance to help you use or manage what we've built.",
  },
  {
    title: 'Support & next steps',
    text: "Where necessary, we'll discuss ongoing support, maintenance, optimization or future improvements to ensure your solution continues to serve your business as it grows.",
  },
]

const appear = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

export function ProcessSection() {
  return (
    <section id="process" className="process section-wrap section-pad" aria-labelledby="process-heading">
      <motion.div
        className="process-head"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={appear}
        transition={{ duration: 0.55 }}
      >
        <p className="eyebrow">PROCESS</p>
        <h2 id="process-heading">A clear process, <em>from idea to implementation.</em></h2>
        <p>No guesswork about what happens after you decide to work with me.</p>
      </motion.div>

      <ol className="process-steps">
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            className="process-step"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={appear}
            transition={{ duration: 0.45, delay: 0.04 * i }}
          >
            <span className="process-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div className="process-step-copy">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      <motion.div
        className="process-cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={appear}
        transition={{ duration: 0.5 }}
      >
        <p>Have a project in mind? Let&rsquo;s make it happen.</p>
        <a href="/contact" className="button">Start a Project <ArrowUpRight size={16} /></a>
      </motion.div>
    </section>
  )
}
