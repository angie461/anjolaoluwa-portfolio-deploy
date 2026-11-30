import { useEffect } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

const CAL_LINK = 'adekola-anjolaoluwa-blessing/discovery-call'

// True once Cal('init', ...) has run in this page load. The SPA keeps one JS
// context across page changes, so without this guard every return visit to
// /contact re-ran init for the same namespace.
let calInitDone = false

// Cal.com discovery call booking. Hidden until siteConfig.bookingUrl is set.
// Uses the official Cal inline-embed snippet (stub + init + inline); the
// "Open in a new tab" link stays as a fallback if the embed is ever blocked.
export function BookingEmbed() {
  useEffect(() => {
    if (window.location.hash === '#book') {
      const timer = window.setTimeout(() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
      return () => window.clearTimeout(timer)
    }
  }, [])
  useEffect(() => {
    if (!siteConfig.bookingUrl) return
    const w = window as unknown as Record<string, any>
    if (!w.Cal) {
      ;(function (C: any, A: string, L: string) {
        const p = function (a: any, ar: unknown) { a.q.push(ar) }
        const d = C.document
        C.Cal =
          C.Cal ||
          function (...args: unknown[]) {
            const cal = C.Cal
            const ar = args
            if (!cal.loaded) {
              cal.ns = {}
              cal.q = cal.q || []
              d.head.appendChild(d.createElement('script')).src = A
              cal.loaded = true
            }
            if (ar[0] === L) {
              const api: any = function (...a2: unknown[]) { p(api, a2) }
              const namespace = ar[1]
              api.q = api.q || []
              if (typeof namespace === 'string') {
                cal.ns[namespace] = cal.ns[namespace] || api
                p(cal.ns[namespace], ar)
                p(cal, ['initNamespace', namespace])
              } else {
                p(cal, ar)
              }
              return
            }
            p(cal, ar)
          }
      })(window, 'https://app.cal.com/embed/embed.js', 'init')
    }
    if (!calInitDone) {
      w.Cal('init', 'discovery', { origin: 'https://app.cal.com' })
      calInitDone = true
    }
    w.Cal.ns['discovery']('inline', {
      elementOrSelector: '#cal-booking-inline',
      config: { layout: 'month_view' },
      calLink: CAL_LINK,
    })
    w.Cal.ns['discovery']('ui', { hideEventTypeDetails: false, layout: 'month_view' })
  }, [])
  if (!siteConfig.bookingUrl) return null
  return <section id="book" className="section-wrap booking-section">
    <div className="booking-head">
      <div><p className="eyebrow">BOOK A CALL</p><h2>Prefer to talk it through? <em>Pick a time.</em></h2></div>
      <a className="inline-link" href={siteConfig.bookingUrl} target="_blank" rel="noreferrer"><CalendarDays size={16} /> Open in a new tab <ArrowUpRight size={15} /></a>
    </div>
    <div id="cal-booking-inline" className="booking-frame booking-cal" />
    <noscript><p><a className="inline-link" href={siteConfig.bookingUrl} target="_blank" rel="noreferrer">Book a discovery call on Cal.com <ArrowUpRight size={15} /></a></p></noscript>
  </section>
}
