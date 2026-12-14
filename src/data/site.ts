// Studio-wide facts used by the layout, structured data, contact links and footer.
// Values marked PLACEHOLDER must be replaced before launch.

export const SITE = {
  name: 'OFFSET',
  /** PLACEHOLDER: the live domain. Also set `site` in astro.config.mjs to the same value. */
  url: 'https://www.example.com',
  city: 'Marrakech',
  country: 'Morocco',
  countryCode: 'MA',
  /**
   * PLACEHOLDER: WhatsApp number in international format, digits only (no +, spaces or 0 prefix),
   * e.g. 2126XXXXXXXX. Every contact button and the contact form send messages here.
   */
  whatsapp: '212600000000',
  /** PLACEHOLDER: the number as people should read it on the page. */
  whatsappDisplay: '+212 6 00 00 00 00',
  /** PLACEHOLDER: street address. Leave empty to show only the city. */
  streetAddress: '',
  /** PLACEHOLDER: full profile URLs (Instagram, Behance, LinkedIn...). Used in footer and structured data. */
  social: [] as { label: string; url: string }[],
  /** Default image for link previews (1200 x 630). */
  ogImage: '/media/og-default.jpg',
};

/** True while the WhatsApp number is still the placeholder. Keeps it out of structured data. */
export const whatsappIsPlaceholder = SITE.whatsapp === '212600000000';

/** A WhatsApp link that opens a chat with an optional pre-filled message. */
export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
