import { useState } from 'react'
import { analyticsConfigured, preference, setPreference } from '../analytics'

export function AnalyticsChoice() {
  const [open, setOpen] = useState(() => !preference())
  if (!analyticsConfigured) return null
  function choose(allow: boolean) {
    setPreference(allow)
    setOpen(false)
  }
  return <>
    <button className="analytics-settings" onClick={() => setOpen(true)}>Cookie settings</button>
    {open && <aside className="analytics-choice" aria-label="Analytics cookies">
      <p>May I use Google Analytics cookies to see how visitors find this portfolio and which projects they explore?</p>
      <button onClick={() => choose(false)}>Decline</button>
      <button onClick={() => choose(true)}>Allow</button>
    </aside>}
  </>
}
