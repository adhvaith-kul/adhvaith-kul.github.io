import { useRef, useState } from 'react'
import { analyticsConfigured, analyticsEnabled, privacySignal, setOptOut } from '../analytics'

export function AnalyticsChoice() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [enabled, setEnabled] = useState(analyticsEnabled)
  const [saved, setSaved] = useState(true)
  if (!analyticsConfigured) return null

  return <>
    <button className="analytics-settings" onClick={() => dialog.current?.showModal()}>Privacy</button>
    <dialog ref={dialog} className="analytics-privacy" aria-labelledby="privacy-title">
      <h3 id="privacy-title">Portfolio analytics</h3>
      <p>I use <a href="https://www.goatcounter.com/help/privacy">GoatCounter</a> to count visits, referral sources,
        campaign tags and interactions like project views and résumé clicks. It uses no analytics cookies.</p>
      <p>GoatCounter uses your IP address and browser information to estimate visits and approximate location.
        I see aggregate reports. If you opt out, this browser saves your choice.</p>
      {privacySignal ? <p>Analytics are off because of your browser’s privacy settings.</p> :
        <button type="button" onClick={() => {
          setSaved(setOptOut(enabled))
          setEnabled(analyticsEnabled())
        }}>{enabled ? 'Turn off analytics' : 'Turn on analytics'}</button>}
      {!saved && <p role="status">Your browser can only apply this choice until the page reloads.</p>}
      <button type="button" onClick={() => dialog.current?.close()}>Close</button>
    </dialog>
  </>
}
