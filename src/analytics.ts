const endpoint = 'https://adhvaith-kul.goatcounter.com/count'
const preferenceKey = 'portfolio-analytics'
export const analyticsConfigured = import.meta.env.PROD && location.hostname === 'adhvaith-kul.github.io'
export const privacySignal = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
  || navigator.doNotTrack === '1'

function declined() {
  try { return localStorage.getItem(preferenceKey) === 'no' } catch { return false }
}

let optedOut = declined()
export function analyticsEnabled() {
  return analyticsConfigured && !optedOut && !privacySignal
}

export function setOptOut(value: boolean) {
  optedOut = value
  try {
    if (value) localStorage.setItem(preferenceKey, 'no')
    else localStorage.removeItem(preferenceKey)
    return true
  } catch { return false }
}

function campaignQuery() {
  const query = new URLSearchParams(location.search)
  const campaign = new URLSearchParams()
  for (const field of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = query.get(field)
    if (value && /^[a-z0-9 _-]{1,80}$/i.test(value)) campaign.set(field, value)
  }
  return campaign.size ? '?' + campaign : ''
}

// GoatCounter's browser endpoint: https://www.goatcounter.com/help/pixel
function count(event?: string) {
  if (!analyticsEnabled() || window.top !== window) return
  const params = new URLSearchParams({
    p: event ?? '/',
    t: event?.replaceAll('_', ' ') ?? document.title,
    e: event ? '1' : '0',
    s: String(screen.width),
    rnd: Math.random().toString(36).slice(2, 9),
  })
  if (navigator.webdriver) params.set('b', '153')
  if (/^https?:\/\//.test(document.referrer)) params.set('r', new URL(document.referrer).origin)
  const campaign = campaignQuery()
  if (campaign) params.set('q', campaign)
  void fetch(endpoint + '?' + params, {
    mode: 'no-cors', credentials: 'omit', referrerPolicy: 'origin', keepalive: true,
  }).catch(() => { /* A blocked counter must not interrupt navigation. */ })
}

if (analyticsConfigured) {
  // Clear the previous host-only GA cookies, retaining any explicit opt-out.
  for (const entry of document.cookie.split(';')) {
    const name = entry.trim().split('=')[0]
    if (name === '_ga' || name === '_ga_ZREE723T37') document.cookie = name + '=; Max-Age=0; Path=/'
  }
  count()
}

export function track(event: string) {
  count(event)
}
