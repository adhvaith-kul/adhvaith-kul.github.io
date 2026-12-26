const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
export const analyticsConfigured = import.meta.env.PROD && /^G-[A-Z0-9]+$/.test(id ?? '')
const key = 'portfolio-analytics'
let enabled = false

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

function gtag(..._args: unknown[]) {
  // Google's command queue expects an arguments object.
  ;(window.dataLayer ??= []).push(arguments)
}

export function preference() {
  try { return localStorage.getItem(key) } catch { return null }
}

export function setPreference(allow: boolean) {
  try { localStorage.setItem(key, allow ? 'yes' : 'no') } catch { /* session only */ }
  if (allow) startAnalytics()
  else if (enabled) {
    enabled = false
    Object.assign(window, { ['ga-disable-' + id]: true })
    for (const entry of document.cookie.split(';')) {
      const name = entry.trim().split('=')[0]
      if (/^_ga(?:_|$)/.test(name)) document.cookie = name + '=; Max-Age=0; Path=/'
    }
    location.reload()
  }
}

function startAnalytics() {
  if (!analyticsConfigured || enabled) return
  enabled = true
  const page = new URL(location.pathname, location.origin)
  const query = new URLSearchParams(location.search)
  for (const field of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = query.get(field)
    if (value && /^[a-z0-9 _-]{1,80}$/i.test(value)) page.searchParams.set(field, value)
  }
  gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
  })
  gtag('js', new Date())
  gtag('config', id, {
    page_location: page.href,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
  })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.appendChild(script)
}

if (analyticsConfigured && preference() === 'yes') startAnalytics()

export function track(event: string) {
  if (enabled) gtag('event', event)
}
