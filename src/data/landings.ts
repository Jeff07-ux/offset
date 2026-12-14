import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import type { ServiceKey } from './services';
import pool from '../assets/gallery/16-dsc01854.webp';
import terrace from '../assets/gallery/38-dsc07326-2.webp';
import bedroom from '../assets/gallery/30-dsc06947-hdr-3.webp';
import lounge from '../assets/gallery/27-dsc06861-hdr.webp';
import livingRoom from '../assets/gallery/63-livin-room-dsc06874-hdr.webp';
import architecture from '../assets/gallery/58-img-6045.webp';
import evening from '../assets/gallery/22-dsc05954.webp';
import kitchen from '../assets/gallery/74-kkitchendsc07156-hdr.webp';

// Local landing pages: one per high-intent search ("real estate photographer Marrakech",
// "photographe immobilier Marrakech"...). Routes: /marrakech/[slug] and /fr/marrakech/[slug].
// Each page must stay genuinely different from the service page it links to.

export type LandingKey = 'real-estate-photography' | 'property-video' | 'airbnb-photography' | 'web-design';

export type Landing = {
  key: LandingKey;
  slug: string;
  service: ServiceKey;
  /** <title> */
  metaTitle: string;
  description: string;
  eyebrow: string;
  /** H1. The second line is shown in the lighter style. */
  title: [string, string];
  intro: string[];
  cover: ImageMetadata;
  coverAlt: string;
  pointsTitle: string;
  points: { title: string; text: string }[];
  listTitle: string;
  list: string[];
  faq: { q: string; a: string }[];
};

type Words = Omit<Landing, 'key' | 'service' | 'cover'>;

const base: { key: LandingKey; service: ServiceKey; cover: ImageMetadata }[] = [
  { key: 'real-estate-photography', service: 'photography', cover: livingRoom },
  { key: 'property-video', service: 'videography', cover: architecture },
  { key: 'airbnb-photography', service: 'photography', cover: pool },
  { key: 'web-design', service: 'websites', cover: lounge },
];

/** Areas of Marrakech mentioned on every landing page. Edit to match where you work. */
export const areas = ['Palmeraie', 'Hivernage', 'Guéliz', 'Medina', 'Amelkis', 'Route de l’Ourika', 'Agafay'];

const en: Record<LandingKey, Words> = {
  'real-estate-photography': {
    slug: 'real-estate-photography',
    metaTitle: 'Real Estate Photographer in Marrakech — OFFSET',
    description:
      'Real estate photography in Marrakech for villas, riads and apartments. Planned light, careful styling and natural editing, by OFFSET.',
    eyebrow: 'MARRAKECH / REAL ESTATE PHOTOGRAPHY',
    title: ['Real estate photography', 'in Marrakech.'],
    intro: [
      'Buyers decide in seconds whether a listing is worth a visit. In Marrakech, where many properties look alike in a thumbnail, honest and well-lit photography is what makes a villa or a riad stand out.',
      'We photograph homes for sale and for rent across the city, timing each room to the light and keeping the colours true, so the visit confirms what the photos promised.',
    ],
    coverAlt: 'Villa living room in Marrakech with garden views',
    pointsTitle: 'Why it matters',
    points: [
      { title: 'More qualified visits', text: 'Clear, accurate images help the right buyers or tenants recognise the right property before they call.' },
      { title: 'Light that suits the city', text: 'Strong Marrakech sun burns out walls and windows. We plan rooms and terraces around softer hours.' },
      { title: 'Ready for every channel', text: 'Agency portals, your website, brochures and social media, from one shoot.' },
    ],
    listTitle: 'What we photograph',
    list: ['Villas and gated residences', 'Riads in the Medina', 'Apartments and penthouses', 'New developments and show homes', 'Exteriors, gardens and pools', 'Twilight and aerial views'],
    faq: [
      { q: 'How quickly can you shoot a property in Marrakech?', a: 'We plan around the property and the weather. Contact us on WhatsApp with the location and the timing you need, and we will confirm the earliest suitable slot.' },
      { q: 'Do you shoot riads in the Medina?', a: 'Yes. Courtyards, deep shade and bright sky need careful exposure, and we plan each riad shoot around that.' },
      { q: 'Can you also film the property?', a: 'Yes. Photography and film can be combined on the same day, which keeps the look consistent.' },
    ],
  },
  'property-video': {
    slug: 'property-video',
    metaTitle: 'Property Video & Drone Filming in Marrakech — OFFSET',
    description:
      'Property films in Marrakech for villas, riads, hotels and developments: stabilised camera, drone views where permitted, and an edit made for social media.',
    eyebrow: 'MARRAKECH / PROPERTY VIDEO',
    title: ['Property video', 'in Marrakech.'],
    intro: [
      'A short film lets someone feel a place before they travel: the walk from the gate, the size of the garden, the quiet around the pool. For buyers abroad and guests planning a stay, that feeling often decides the booking or the visit.',
      'We film villas, riads, hotels and new developments in and around Marrakech, with slow, stabilised movement and, where permitted, aerial views that place the property in its landscape.',
    ],
    coverAlt: 'Contemporary villa facade in Marrakech',
    pointsTitle: 'Why film',
    points: [
      { title: 'Sells the experience', text: 'Movement and sound show what a still cannot: scale, flow between spaces and atmosphere.' },
      { title: 'Made for social media', text: 'Vertical versions for Reels and TikTok, cut from the same shoot as the main film.' },
      { title: 'Context from above', text: 'Aerial shots show the setting, from the Palmeraie to the Atlas foothills, where flying is allowed.' },
    ],
    listTitle: 'What we film',
    list: ['Villa and riad tours', 'Hotel and guest house films', 'Development and off-plan projects', 'Drone views, where permitted', 'Short loops for websites', 'Vertical films for social media'],
    faq: [
      { q: 'Can you fly a drone everywhere in Marrakech?', a: 'No. Drone use in Morocco is regulated and not allowed everywhere. We check each location and only plan aerial shots where they are permitted.' },
      { q: 'How long does a property film take to shoot?', a: 'Most properties are filmed in one day or less. We share a storyboard first so the day runs to plan.' },
      { q: 'Do we get versions for Instagram?', a: 'Yes. Every film comes with vertical cut-downs for Reels, Stories and TikTok.' },
    ],
  },
  'airbnb-photography': {
    slug: 'airbnb-photography',
    metaTitle: 'Airbnb & Holiday Rental Photography in Marrakech — OFFSET',
    description:
      'Airbnb and holiday rental photography in Marrakech for villas, riads and apartments. Images that make guests book, sized for Airbnb and Booking.',
    eyebrow: 'MARRAKECH / AIRBNB PHOTOGRAPHY',
    title: ['Airbnb photography', 'in Marrakech.'],
    intro: [
      'On Airbnb and Booking, guests scroll past dozens of Marrakech rentals before they stop. The cover photo and the first few images decide whether they open your listing or move on.',
      'We photograph villas, riads and apartments for short-term rental, showing the rooms honestly and the moments guests come for: the pool in the late afternoon, breakfast on the terrace, a bedroom in soft morning light.',
    ],
    coverAlt: 'Courtyard pool of a holiday rental in Marrakech',
    pointsTitle: 'What changes',
    points: [
      { title: 'A stronger first image', text: 'We plan the cover shot with you, so the listing stands out in search results on the platform.' },
      { title: 'Honest and inviting', text: 'Accurate images set the right expectations, which helps reviews as much as bookings.' },
      { title: 'A complete set', text: 'Every room, the outdoor spaces and the details guests ask about, in the order the listing needs.' },
    ],
    listTitle: 'What we photograph',
    list: ['Private villas with pools', 'Riads and guest houses', 'Apartments in Guéliz and Hivernage', 'Bedrooms and bathrooms', 'Terraces, rooftops and gardens', 'Details and amenities'],
    faq: [
      { q: 'Are the images sized for Airbnb and Booking?', a: 'Yes. You receive versions ready to upload to rental platforms, plus high-resolution files for your own website.' },
      { q: 'Should the property be ready before the shoot?', a: 'Yes, ideally prepared as for a guest arrival. We send a short checklist and make small styling adjustments on the day.' },
      { q: 'Can you photograph several properties for one host?', a: 'Yes. We can plan several rentals together and keep the style consistent across your listings.' },
    ],
  },
  'web-design': {
    slug: 'web-design',
    metaTitle: 'Website Design for Real Estate in Marrakech — OFFSET',
    description:
      'Website design in Marrakech for real estate agencies, villas, riads and hospitality brands. Fast, bilingual and built to be found on Google.',
    eyebrow: 'MARRAKECH / WEBSITE DESIGN',
    title: ['Website design', 'in Marrakech.'],
    intro: [
      'Listing platforms take a commission and look the same for everyone. Your own website is where a villa, a riad or an agency can show its character, take direct enquiries and be found on Google.',
      'We design and build websites for real estate and hospitality businesses in Marrakech, in French and English, around photography and film that we can create alongside.',
    ],
    coverAlt: 'Open-plan lounge photographed for a Marrakech property website',
    pointsTitle: 'What you get',
    points: [
      { title: 'Direct enquiries', text: 'Clear contact paths, including WhatsApp, so guests and buyers reach you without a middleman.' },
      { title: 'Bilingual from the start', text: 'French and English versions that search engines understand as one site in two languages.' },
      { title: 'Built to be found', text: 'Fast pages, clean structure and local SEO foundations for searches in Marrakech.' },
    ],
    listTitle: 'Who it is for',
    list: ['Real estate agencies', 'Villas and holiday rentals', 'Riads and guest houses', 'Boutique hotels', 'Property developers', 'Interior designers and architects'],
    faq: [
      { q: 'Can the website be in French and English?', a: 'Yes. We build bilingual sites with proper language settings, so each version can rank on its own.' },
      { q: 'Can guests contact us on WhatsApp from the site?', a: 'Yes. WhatsApp buttons and pre-filled enquiry messages are a natural fit for Morocco.' },
      { q: 'Do you also take the photos?', a: 'We can. Planning the website and the photography together gives the strongest result.' },
    ],
  },
};

const fr: Record<LandingKey, Words> = {
  'real-estate-photography': {
    slug: 'photographe-immobilier',
    metaTitle: 'Photographe immobilier à Marrakech — OFFSET',
    description:
      'Photographe immobilier à Marrakech pour villas, riads et appartements. Lumière préparée, mise en scène soignée et retouche naturelle, par OFFSET.',
    eyebrow: 'MARRAKECH / PHOTOGRAPHIE IMMOBILIÈRE',
    title: ['Photographe immobilier', 'à Marrakech.'],
    intro: [
      'Un acheteur décide en quelques secondes si une annonce mérite une visite. À Marrakech, où beaucoup de biens se ressemblent en miniature, une photographie honnête et bien éclairée fait la différence pour une villa ou un riad.',
      'Nous photographions des biens à vendre et à louer dans toute la ville, en adaptant chaque pièce à la lumière et en gardant des couleurs fidèles, pour que la visite confirme ce que les photos promettent.',
    ],
    coverAlt: 'Salon d’une villa à Marrakech avec vue sur le jardin',
    pointsTitle: 'Pourquoi c’est important',
    points: [
      { title: 'Des visites plus qualifiées', text: 'Des images claires et fidèles aident les bons acheteurs ou locataires à reconnaître le bon bien avant d’appeler.' },
      { title: 'Une lumière adaptée à la ville', text: 'Le soleil de Marrakech brûle les murs et les fenêtres. Nous prévoyons pièces et terrasses aux heures plus douces.' },
      { title: 'Prêtes pour tous les supports', text: 'Portails immobiliers, site web, brochures et réseaux sociaux, à partir d’une seule séance.' },
    ],
    listTitle: 'Ce que nous photographions',
    list: ['Villas et résidences sécurisées', 'Riads de la Médina', 'Appartements et penthouses', 'Programmes neufs et appartements témoins', 'Extérieurs, jardins et piscines', 'Vues au crépuscule et aériennes'],
    faq: [
      { q: 'En combien de temps pouvez-vous photographier un bien à Marrakech ?', a: 'Nous nous organisons selon le bien et la météo. Écrivez-nous sur WhatsApp avec l’adresse et le délai souhaité, nous vous confirmerons le premier créneau adapté.' },
      { q: 'Photographiez-vous les riads de la Médina ?', a: 'Oui. Patios, ombres profondes et ciel lumineux demandent une exposition précise, et nous préparons chaque séance en riad en conséquence.' },
      { q: 'Pouvez-vous aussi filmer le bien ?', a: 'Oui. Photo et vidéo peuvent se faire le même jour, ce qui garde un rendu cohérent.' },
    ],
  },
  'property-video': {
    slug: 'video-immobiliere',
    metaTitle: 'Vidéo immobilière et drone à Marrakech — OFFSET',
    description:
      'Films immobiliers à Marrakech pour villas, riads, hôtels et programmes neufs : caméra stabilisée, vues de drone lorsque c’est autorisé et montages pour les réseaux.',
    eyebrow: 'MARRAKECH / VIDÉO IMMOBILIÈRE',
    title: ['Vidéo immobilière', 'à Marrakech.'],
    intro: [
      'Un court film fait ressentir un lieu avant même le voyage : l’arrivée depuis le portail, la taille du jardin, le calme autour de la piscine. Pour un acheteur à l’étranger ou un voyageur qui prépare son séjour, cette sensation décide souvent de la visite ou de la réservation.',
      'Nous filmons villas, riads, hôtels et programmes neufs à Marrakech et alentour, avec des mouvements lents et stabilisés et, lorsque c’est autorisé, des vues aériennes qui situent le bien dans son paysage.',
    ],
    coverAlt: 'Façade d’une villa contemporaine à Marrakech',
    pointsTitle: 'Pourquoi la vidéo',
    points: [
      { title: 'Elle vend l’expérience', text: 'Le mouvement et le son montrent ce qu’une photo ne peut pas : l’échelle, l’enchaînement des espaces et l’atmosphère.' },
      { title: 'Pensée pour les réseaux', text: 'Des versions verticales pour Reels et TikTok, issues du même tournage que le film principal.' },
      { title: 'Le contexte vu du ciel', text: 'Les plans aériens montrent l’environnement, de la Palmeraie aux contreforts de l’Atlas, là où le vol est autorisé.' },
    ],
    listTitle: 'Ce que nous filmons',
    list: ['Visites de villas et de riads', 'Films pour hôtels et maisons d’hôtes', 'Programmes neufs et projets sur plan', 'Vues de drone, si autorisées', 'Courtes boucles pour sites web', 'Films verticaux pour les réseaux'],
    faq: [
      { q: 'Peut-on faire voler un drone partout à Marrakech ?', a: 'Non. L’usage des drones est réglementé au Maroc et n’est pas autorisé partout. Nous vérifions chaque lieu et ne prévoyons des plans aériens que là où ils sont permis.' },
      { q: 'Combien de temps dure le tournage d’un film immobilier ?', a: 'La plupart des biens se filment en une journée ou moins. Nous partageons d’abord un storyboard pour que la journée se déroule comme prévu.' },
      { q: 'Recevons-nous des versions pour Instagram ?', a: 'Oui. Chaque film est livré avec des versions verticales pour Reels, Stories et TikTok.' },
    ],
  },
  'airbnb-photography': {
    slug: 'photographe-airbnb',
    metaTitle: 'Photographe Airbnb et location saisonnière à Marrakech — OFFSET',
    description:
      'Photographie Airbnb et location saisonnière à Marrakech pour villas, riads et appartements. Des images qui donnent envie de réserver, adaptées à Airbnb et Booking.',
    eyebrow: 'MARRAKECH / PHOTOGRAPHIE AIRBNB',
    title: ['Photographe Airbnb', 'à Marrakech.'],
    intro: [
      'Sur Airbnb et Booking, les voyageurs font défiler des dizaines de locations à Marrakech avant de s’arrêter. La photo de couverture et les premières images décident s’ils ouvrent votre annonce ou passent à la suivante.',
      'Nous photographions villas, riads et appartements en location courte durée, en montrant les pièces avec honnêteté et les moments que les voyageurs recherchent : la piscine en fin d’après-midi, le petit-déjeuner en terrasse, une chambre dans la douce lumière du matin.',
    ],
    coverAlt: 'Piscine de patio d’une location saisonnière à Marrakech',
    pointsTitle: 'Ce qui change',
    points: [
      { title: 'Une première image plus forte', text: 'Nous préparons avec vous la photo de couverture, pour que l’annonce se démarque dans les résultats de la plateforme.' },
      { title: 'Fidèle et accueillant', text: 'Des images exactes créent les bonnes attentes, ce qui aide autant les avis que les réservations.' },
      { title: 'Une série complète', text: 'Chaque pièce, les extérieurs et les détails que les voyageurs demandent, dans l’ordre dont l’annonce a besoin.' },
    ],
    listTitle: 'Ce que nous photographions',
    list: ['Villas privées avec piscine', 'Riads et maisons d’hôtes', 'Appartements à Guéliz et Hivernage', 'Chambres et salles de bain', 'Terrasses, rooftops et jardins', 'Détails et équipements'],
    faq: [
      { q: 'Les images sont-elles adaptées à Airbnb et Booking ?', a: 'Oui. Vous recevez des versions prêtes à publier sur les plateformes, ainsi que des fichiers haute résolution pour votre propre site.' },
      { q: 'Le bien doit-il être prêt avant la séance ?', a: 'Oui, idéalement préparé comme pour l’arrivée d’un voyageur. Nous envoyons une courte liste de préparation et faisons de petits ajustements sur place.' },
      { q: 'Pouvez-vous photographier plusieurs biens pour un même hôte ?', a: 'Oui. Nous pouvons organiser plusieurs locations ensemble et garder un style cohérent sur toutes vos annonces.' },
    ],
  },
  'web-design': {
    slug: 'creation-site-web',
    metaTitle: 'Création de site web immobilier à Marrakech — OFFSET',
    description:
      'Création de sites web à Marrakech pour agences immobilières, villas, riads et marques d’hôtellerie. Rapides, bilingues et conçus pour être trouvés sur Google.',
    eyebrow: 'MARRAKECH / CRÉATION DE SITE WEB',
    title: ['Création de site web', 'à Marrakech.'],
    intro: [
      'Les plateformes de réservation prennent une commission et se ressemblent toutes. Votre propre site est l’endroit où une villa, un riad ou une agence peut montrer son caractère, recevoir des demandes directes et être trouvé sur Google.',
      'Nous concevons et développons des sites pour les professionnels de l’immobilier et de l’hôtellerie à Marrakech, en français et en anglais, autour de photos et de films que nous pouvons réaliser en parallèle.',
    ],
    coverAlt: 'Salon ouvert photographié pour le site d’un bien à Marrakech',
    pointsTitle: 'Ce que vous obtenez',
    points: [
      { title: 'Des demandes directes', text: 'Des contacts simples, WhatsApp compris, pour que voyageurs et acheteurs vous joignent sans intermédiaire.' },
      { title: 'Bilingue dès le départ', text: 'Des versions française et anglaise que les moteurs de recherche comprennent comme un seul site en deux langues.' },
      { title: 'Conçu pour être trouvé', text: 'Des pages rapides, une structure propre et des bases de SEO local pour les recherches à Marrakech.' },
    ],
    listTitle: 'Pour qui',
    list: ['Agences immobilières', 'Villas et locations saisonnières', 'Riads et maisons d’hôtes', 'Hôtels de charme', 'Promoteurs immobiliers', 'Architectes et architectes d’intérieur'],
    faq: [
      { q: 'Le site peut-il être en français et en anglais ?', a: 'Oui. Nous créons des sites bilingues avec les bons réglages de langue, pour que chaque version puisse se positionner.' },
      { q: 'Les visiteurs peuvent-ils nous contacter sur WhatsApp depuis le site ?', a: 'Oui. Les boutons WhatsApp et les messages pré-remplis sont parfaitement adaptés au Maroc.' },
      { q: 'Prenez-vous aussi les photos ?', a: 'Oui. Préparer le site et les photos ensemble donne le meilleur résultat.' },
    ],
  },
};

const build = (words: Record<LandingKey, Words>): Landing[] => base.map((b) => ({ ...b, ...words[b.key] }));
const byLang: Record<Lang, Landing[]> = { en: build(en), fr: build(fr) };

export const getLandings = (lang: Lang = 'en') => byLang[lang];

/** Supporting images for the landing pages, picked by index so each page looks different. */
export const landingFrames = [
  [pool, bedroom, terrace],
  [evening, terrace, lounge],
  [bedroom, kitchen, evening],
  [livingRoom, pool, architecture],
];
