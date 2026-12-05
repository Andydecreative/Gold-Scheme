/**
 * SINGLE SOURCE for business details shown on the public site.
 * Any value wrapped in [square brackets] is a PLACEHOLDER and renders with a dashed underline
 * (see components/Editable.tsx). Replace with real, approved details before launch.
 * Do not add claims (history, awards, certifications) that the business has not confirmed.
 */
export const siteConfig = {
  brandName: 'XXX', // TODO: replace with the final brand name
  productName: 'Gold Savings & Management Platform',
  contact: {
    phone: '[Phone number]',
    email: '[Email address]',
    address: '[Showroom address]',
    hours: '[Opening hours]',
  },
  legal: {
    entityName: '[Registered business name]',
    gstin: '[GSTIN]',
    grievanceOfficer: '[Grievance officer name and contact]',
  },
} as const;
