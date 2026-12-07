export const site = {
  name: 'Scalvini',
  url: 'https://scalvini.in',
  description:
    'Scalvini is a premium Indian furniture brand crafting contemporary sofas, lounge chairs and occasional furniture in its own manufacturing workshop.',
  address: {
    lines: ['Office No. 17, Savani Apartments', 'Rajawadi Naka, M. G. Road', 'Ghatkopar (E), Mumbai - 400077'],
    mapUrl:
      'https://maps.app.goo.gl/EdeLnRu4otwNdSmA7',
  },
  factoryAddress: {
    lines: ['Aadeshwar Enterprise, A-24', 'Harihar Complex, Mankoli Naka', 'Dapode, Bhiwandi, Thane - 421302'],
    mapUrl: 'https://maps.app.goo.gl/vLpoUH8FcdPC4QW66',
  },
  phones: [
    { display: '+91 95942 61829', href: 'tel:+919594261829' },
    { display: '+91 90299 61829', href: 'tel:+919029961829' },
  ],
  emails: ['hello@scalvini.in', 'shubham.c@scalvini.in', 'nilesh.c@scalvini.in'],
  whatsappNumber: '919594261829',
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '10:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  // Add the official profile URLs here; only entries listed are rendered.
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/scalvini.in/' }
  ] as { label: string; href: string }[],
}

export const navigation = [
  { label: 'Collections', href: '/collections' },
  { label: 'Our Story', href: '/about' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Founders', href: '/founders' },
  { label: 'Contact', href: '/contact' },
]

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? '/api/enquiry'

// Cloudflare Turnstile site key. This value is public by design (the secret key never goes in the repo).
// Leave empty to disable the widget. Paste the key from the Turnstile dashboard here.
export const turnstileSiteKey = '0x4AAAAAAGjCmXI-eCdz7w47'
