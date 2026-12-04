type Organization = 'spiralyze' | 'kite' | 'nyu' | 'bits'

export function OrganizationLogo({ organization }: { organization: Organization }) {
  const extension = organization === 'nyu' || organization === 'spiralyze' ? 'svg' : 'png'
  return <img
    className={`org-logo org-logo-${organization}`}
    src={import.meta.env.BASE_URL + 'logos/' + organization + '.' + extension}
    alt=""
    decoding="async"
  />
}
