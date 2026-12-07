/**
 * SINGLE SOURCE for business details shown on the public site.
 * Confirm remaining legal, email and opening-hour details before launch.
 */
export const siteConfig = {
  brandName: 'Sri Adhilakshmi Jewellers',
  productName: 'Gold Savings Scheme',
  tagline: 'Gold savings, thoughtfully recorded.',
  contact: {
    phone: '089127 30034',
    phoneTel: '+918912730034',
    whatsapp: '+918179210034',
    whatsappDisplay: '+91 81792 10034',
    whatsappUrl: 'https://wa.me/918179210034',
    email: '',
    hours: '[Opening hours]',
    locations: [
      {
        name: 'Visakhapatnam Showroom',
        address: 'Door No 11-66, Opposite Chandana Textiles, Main Road BRTS, Gajapathi Nagar, Visakhapatnam-530008, Andhra Pradesh',
        mapsUrl: 'https://share.google/pRxtcASW1qgfdkb1a',
        embedUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3800.204369319742!2d83.2701103!3d17.7350071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDQ0JzA2LjAiTiA4M8KwMTYnMTIuNCJF!5e0!3m2!1sen!2sin!4v1796667908336!5m2!1sen!2sin',
      },
      {
        name: 'Srungavarapukota Branch',
        address: 'Opposite Muntaj Hotel, Main Road, Srungavarapukota, Vizianagaram-535145, Andhra Pradesh',
        mapsUrl: 'https://www.google.com/maps?q=18.1047484,83.1382007',
        embedUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3792.2823394483185!2d83.1382007!3d18.1047484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDA2JzE3LjEiTiA4M8KwMDgnMTcuNSJF!5e0!3m2!1sen!2sin!4v1796667880702!5m2!1sen!2sin',
      },
    ],
  },
  legal: {
    entityName: '[Registered business name]',
    gstin: '[GSTIN]',
    grievanceOfficer: '[Grievance officer name and contact]',
  },
} as const;
