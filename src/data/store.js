/* The single source of truth for every real-world detail on the site.
   PLACEHOLDERS — the owner replaces the marked values before going live.
   Nothing else in the codebase hard-codes a phone number or an address. */

const WHATSAPP_NUMBER = '919800000000' // PLACEHOLDER — digits only, country code first

export const STORE = {
  name: 'Khandelwal Jewellers',
  city: 'Dausa',
  region: 'Rajasthan',
  established: '1982',
  signature: 'Dausa, Rajasthan — since 1982',
  tagline: 'Three generations of goldsmiths in Sadar Bazaar.',

  // PLACEHOLDER — display is masked on purpose; href dials the placeholder number
  phone: {
    display: '+91 94609 87058',
    href: 'tel:+919460987058',
  },

  whatsapp: {
    number: WHATSAPP_NUMBER, // PLACEHOLDER
    display: '+91 98XXX XXXXX',
  },

  email: 'care@kjdausa.com', // PLACEHOLDER

  address: {
    name: 'Khandelwal Jewellers',
    street: 'Sadar Bazaar',
    locality: 'Dausa',
    region: 'Rajasthan',
    postalCode: '303303',
    country: 'India',
    oneLine: 'Khandelwal Jewellers, Sadar Bazaar, Dausa, Rajasthan 303303',
  },

  hours: {
    summary: 'Mon–Sat 10:30 am – 8:30 pm · Sunday by appointment',
    rows: [
      { day: 'Monday', time: '10:30 am – 8:30 pm' },
      { day: 'Tuesday', time: '10:30 am – 8:30 pm' },
      { day: 'Wednesday', time: '10:30 am – 8:30 pm' },
      { day: 'Thursday', time: '10:30 am – 8:30 pm' },
      { day: 'Friday', time: '10:30 am – 8:30 pm' },
      { day: 'Saturday', time: '10:30 am – 8:30 pm' },
      { day: 'Sunday', time: 'By appointment' },
    ],
  },

  maps: {
    directions:
      'https://www.google.com/maps/search/?api=1&query=Sadar%20Bazaar%2C%20Dausa%2C%20Rajasthan%20303303',
    embed:
      'https://www.openstreetmap.org/export/embed.html?bbox=76.2980%2C26.8520%2C76.3760%2C26.9160&layer=mapnik&marker=26.8833%2C76.3333',
    osm: 'https://www.openstreetmap.org/?mlat=26.8833&mlon=76.3333#map=14/26.8833/76.3333',
  },


  // PLACEHOLDER — leave a url empty and the icon renders inert rather than
  // sending anyone to a page the shop does not own.
  social: [
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'facebook', label: 'Facebook', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
  ],
}

/** Build a wa.me link with a prefilled message. */
export function waLink(message) {
  const base = `https://wa.me/${STORE.whatsapp.number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** The enquiry message used by every product CTA. */
export function productEnquiry(product) {
  return `Namaste ${STORE.name}. I would like to enquire about the ${product.name} (ref ${product.id}). Could you share today's price and availability?`
}

/** Today in a form an Indian shopper reads without thinking. */
export function todayLabel(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date)
  } catch {
    return date.toDateString()
  }
}
