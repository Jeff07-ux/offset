import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import livingRoom from '../assets/gallery/63-livin-room-dsc06874-hdr.webp';
import pool from '../assets/gallery/16-dsc01854.webp';
import facade from '../assets/gallery/42-dsc07397-3.webp';
import bedroom from '../assets/gallery/30-dsc06947-hdr-3.webp';
import kitchen from '../assets/gallery/74-kkitchendsc07156-hdr.webp';
import detail from '../assets/gallery/13-dsc01820.webp';
import terrace from '../assets/gallery/38-dsc07326-2.webp';
import lounge from '../assets/gallery/27-dsc06861-hdr.webp';
import architecture from '../assets/gallery/58-img-6045.webp';
import evening from '../assets/gallery/22-dsc05954.webp';

// The studio's services, in English and French. Used by /services, /services/[slug],
// their French twins under /fr/services and the Marrakech landing pages.
// Images are shared between languages; only the words change.

export type ServiceKey = 'photography' | 'videography' | 'websites' | 'seo' | 'branding' | 'design';

export type Service = {
  key: ServiceKey;
  /** URL segment, in the page's language. */
  slug: string;
  number: string;
  eyebrow: string;
  title: string;
  /** One sentence for cards and meta descriptions. */
  summary: string;
  /** Opening paragraph on the service page. */
  intro: string;
  subs: string[];
  cover: ImageMetadata;
  coverAlt: string;
  /** Plays in place of the cover where a film makes more sense than a still. */
  film?: { src: string; poster: string };
  included: { title: string; text: string }[];
  deliverables: string[];
  frames: { image: ImageMetadata; alt: string }[];
  faq: { q: string; a: string }[];
};

type Media = Pick<Service, 'key' | 'number' | 'cover' | 'film'> & { frames: ImageMetadata[] };
type Words = Omit<Service, 'key' | 'number' | 'cover' | 'film' | 'frames'> & { frameAlts: string[] };

const media: Media[] = [
  { key: 'photography', number: '01', cover: livingRoom, frames: [pool, bedroom, kitchen, detail] },
  {
    key: 'videography',
    number: '02',
    cover: terrace,
    film: { src: '/media/studio-film.mp4', poster: '/media/studio-film-poster.jpg' },
    frames: [architecture, evening, lounge, facade],
  },
  { key: 'websites', number: '03', cover: lounge, frames: [livingRoom, pool, bedroom, architecture] },
  { key: 'seo', number: '04', cover: architecture, frames: [pool, livingRoom, terrace, detail] },
  { key: 'branding', number: '05', cover: detail, frames: [facade, bedroom, evening, lounge] },
  { key: 'design', number: '06', cover: bedroom, frames: [kitchen, architecture, pool, terrace] },
];

const en: Record<ServiceKey, Words> = {
  photography: {
    slug: 'photography',
    eyebrow: 'STILL IMAGE',
    title: 'Photography',
    summary: 'Considered images for listings, interior projects and spaces of every kind.',
    intro:
      'We photograph villas, riads, apartments and interiors so that each image does one job well: it shows the space honestly, and it makes someone want to be there. Light, composition and timing are planned around the property, not around a template.',
    subs: ['Airbnb', 'Interior design', 'Spaces'],
    coverAlt: 'Living room of a villa with garden views, photographed by OFFSET',
    included: [
      { title: 'A walk-through first', text: 'We visit or review the property beforehand to plan rooms, angles and the best light for each space.' },
      { title: 'Daylight and dusk', text: 'Shoots are timed to the sun. Pools and terraces are often best at golden hour or twilight.' },
      { title: 'Styling on the day', text: 'Small adjustments to furniture, linen and objects so each frame reads clean and lived-in.' },
      { title: 'Careful editing', text: 'Exposure blending for windows and interiors, true-to-life colour and straight verticals.' },
    ],
    deliverables: ['High-resolution edited images', 'Web-ready versions for listings and social', 'A curated selection for your homepage', 'Usage rights for your marketing'],
    frameAlts: ['Courtyard pool under a woven canopy', 'Bedroom with soft morning light', 'Kitchen with warm wood and stone', 'Interior detail'],
    faq: [
      { q: 'How many images will we receive?', a: 'It depends on the size of the property and its use. We agree a shot list with you before the shoot, so you know what to expect.' },
      { q: 'Do you shoot outside Marrakech?', a: 'Yes. We are based in Marrakech and travel across Morocco for projects.' },
      { q: 'Can we use the images on Airbnb and Booking?', a: 'Yes. You receive versions sized for listing platforms, your website and social media.' },
    ],
  },
  videography: {
    slug: 'videography',
    eyebrow: 'MOTION',
    title: 'Videography',
    summary: 'Commercial and realtor films that move through a property and give a feeling for being there.',
    intro:
      'A film can do what a photograph cannot: carry someone from the gate to the terrace and let them feel the scale, the light and the quiet of a place. We plan each film as a short sequence, shot with stabilised camera moves and edited to music.',
    subs: ['Commercial', 'Realtor', 'Films'],
    coverAlt: 'Terrace and pool of a villa, from an OFFSET film',
    included: [
      { title: 'A storyboard', text: 'A simple shot plan that follows the way a guest or buyer would move through the property.' },
      { title: 'Stabilised movement', text: 'Smooth, slow camera moves that feel calm and expensive rather than busy.' },
      { title: 'Aerial views', text: 'Where permitted, drone shots to place the property in its landscape.' },
      { title: 'Edit, colour and music', text: 'A finished film, colour-graded and cut to licensed music.' },
    ],
    deliverables: ['A main film in 16:9', 'Vertical cut-downs for Reels and TikTok', 'Short loops for your website', 'Still frames from the footage'],
    frameAlts: ['Facade of a contemporary villa', 'Pool and terrace at the end of the day', 'Open-plan lounge with garden views', 'Villa entrance among the trees'],
    faq: [
      { q: 'How long is a property film?', a: 'Most main films run between one and two minutes, with shorter vertical versions for social media.' },
      { q: 'Can photography and film be shot on the same day?', a: 'Often, yes. Combining them saves time on location and keeps the look consistent.' },
      { q: 'Do you provide music?', a: 'Yes. We use licensed tracks so the film can be published on your channels.' },
    ],
  },
  websites: {
    slug: 'websites',
    eyebrow: 'DIGITAL',
    title: 'Website creation',
    summary: 'Distinctive websites for real estate and businesses, built to be found through SEO.',
    intro:
      'Good images deserve a good home. We design and build fast, distinctive websites for properties, agencies and businesses, so that your photography and films are shown at their best and people can find you through search.',
    subs: ['Real estate', 'Business', 'SEO'],
    coverAlt: 'Open-plan lounge photographed for a property website',
    included: [
      { title: 'Design around your imagery', text: 'Layouts built to let photographs and films lead, with type and space that feel considered.' },
      { title: 'Search foundations', text: 'Clean structure, fast pages, readable content and the technical basics search engines look for.' },
      { title: 'Easy to update', text: 'A setup you can keep current, with new listings, projects or articles added without friction.' },
      { title: 'Ready for every screen', text: 'Every page is designed and tested for phones as carefully as for desktop.' },
    ],
    deliverables: ['A custom designed website', 'On-page SEO setup', 'Image and film optimisation', 'Launch and handover'],
    frameAlts: ['Living room with garden views', 'Courtyard pool under a woven canopy', 'Bedroom with soft morning light', 'Facade of a contemporary villa'],
    faq: [
      { q: 'Do we need new photography for the website?', a: 'Not always, but sites built around fresh, consistent imagery feel stronger. We can plan both together.' },
      { q: 'Will the site work well on phones?', a: 'Yes. Most visitors arrive on a phone, so mobile layouts are designed first, not adapted at the end.' },
      { q: 'Can you help people find us on Google?', a: 'We build every site on solid SEO foundations: structure, speed, metadata and content that answers real questions.' },
    ],
  },
  seo: {
    slug: 'seo',
    eyebrow: 'SEARCH',
    title: 'SEO',
    summary: 'Search optimisation that helps villas, riads and property businesses in Marrakech get found on Google.',
    intro:
      'Beautiful images only work if people see them. We improve how your website and business appear in search: the technical health of the site, the pages and words that match what people look for, and the local signals that put you on the map in Marrakech.',
    subs: ['Local SEO', 'Technical SEO', 'Content'],
    coverAlt: 'Contemporary villa architecture in Marrakech',
    included: [
      { title: 'An audit first', text: 'We review your site, how it ranks today and who you compete with, to find where the clearest gains are.' },
      { title: 'Technical fixes', text: 'Speed, structure, indexing, metadata and structured data, fixed at the source rather than patched.' },
      { title: 'Local presence', text: 'Google Business Profile, consistent business details and reviews, so you appear in local and map results.' },
      { title: 'Content that answers', text: 'Pages and articles written around the real questions buyers and guests ask, in English and French.' },
    ],
    deliverables: ['An SEO audit with clear priorities', 'Technical fixes on your website', 'Google Business Profile setup or review', 'A content plan for the months ahead'],
    frameAlts: ['Courtyard pool under a woven canopy', 'Living room with garden views', 'Terrace and pool of a villa', 'Interior detail'],
    faq: [
      { q: 'How long does SEO take to work?', a: 'SEO builds over months, not days. Technical fixes can help quickly; content and local visibility grow steadily over time.' },
      { q: 'Do you work on websites you did not build?', a: 'Yes. We start with an audit of your current site and work with what you have wherever possible.' },
      { q: 'Do you optimise in French as well as English?', a: 'Yes. Many searches in Morocco happen in French, so we write and optimise content in both languages.' },
    ],
  },
  branding: {
    slug: 'branding',
    eyebrow: 'IDENTITY',
    title: 'Branding',
    summary: 'Visual identities for villas, riads, hotels and property brands, so every image and page feels like yours.',
    intro:
      'A property brand is more than a logo. It is the name, the colours, the type and the tone that make a place recognisable from a listing, a website or a sign at the gate. We build identities that sit naturally next to the photography and films we make.',
    subs: ['Logo', 'Visual identity', 'Guidelines'],
    coverAlt: 'Interior detail with natural materials',
    included: [
      { title: 'Discovery', text: 'We learn what makes the place or the business different, and who it needs to speak to.' },
      { title: 'Identity design', text: 'Logo, colour palette and typography, designed together and tested at every size.' },
      { title: 'Tone of voice', text: 'A few clear principles for how the brand writes, from listings to social captions.' },
      { title: 'Guidelines', text: 'A short brand guide, so anyone on your team can use the identity correctly.' },
    ],
    deliverables: ['Logo files in every format', 'Colour and type system', 'Brand guidelines', 'Templates for listings and social media'],
    frameAlts: ['Villa entrance among the trees', 'Bedroom with soft morning light', 'Pool and terrace at the end of the day', 'Open-plan lounge with garden views'],
    faq: [
      { q: 'Can you refresh an existing brand?', a: 'Yes. We can refine what you have instead of starting over, and keep what people already recognise.' },
      { q: 'Do we need branding before a website?', a: 'It helps. A clear identity makes the website, the photography and social media feel like one brand.' },
      { q: 'Can branding, photography and the website be done together?', a: 'Yes. Planning them together keeps everything consistent and saves time.' },
    ],
  },
  design: {
    slug: 'design',
    eyebrow: 'GRAPHIC',
    title: 'Design',
    summary: 'Brochures, presentations and social media design that show your property with the same care as the photography.',
    intro:
      'Once the images exist, they need to be put to work. We design the material that carries them: property brochures, sales presentations, social media posts and signage, laid out with the same calm and precision as everything else we make.',
    subs: ['Print', 'Presentations', 'Social media'],
    coverAlt: 'Bedroom with soft morning light',
    included: [
      { title: 'Property brochures', text: 'Print and digital brochures that present a villa, a development or a collection of properties.' },
      { title: 'Sales presentations', text: 'Decks for buyers, investors or partners, built around your strongest images.' },
      { title: 'Social media design', text: 'Post and story templates that keep your feed consistent and easy to update.' },
      { title: 'Print-ready files', text: 'Files prepared for your printer, with the right formats, margins and colour settings.' },
    ],
    deliverables: ['A designed brochure or presentation', 'Social media templates', 'Print-ready and web files', 'Editable source files on request'],
    frameAlts: ['Kitchen with warm wood and stone', 'Facade of a contemporary villa', 'Courtyard pool under a woven canopy', 'Terrace and pool of a villa'],
    faq: [
      { q: 'Can you use photos we already have?', a: 'Yes, when the quality allows. We will tell you honestly if a new shoot would make a real difference.' },
      { q: 'Do you prepare files for printing?', a: 'Yes. You receive print-ready files with the right formats and colour settings for your printer.' },
      { q: 'Can the material be in French and English?', a: 'Yes. We design in one or both languages.' },
    ],
  },
};

const fr: Record<ServiceKey, Words> = {
  photography: {
    slug: 'photographie',
    eyebrow: 'IMAGE FIXE',
    title: 'Photographie',
    summary: 'Des images soignées pour les annonces, les projets d’architecture intérieure et les lieux de toute nature.',
    intro:
      'Nous photographions villas, riads, appartements et intérieurs pour que chaque image remplisse bien sa mission : montrer le lieu avec honnêteté, et donner envie d’y être. La lumière, le cadrage et le moment sont pensés pour le bien, pas pour un modèle tout fait.',
    subs: ['Airbnb', 'Architecture intérieure', 'Espaces'],
    coverAlt: 'Salon d’une villa avec vue sur le jardin, photographié par OFFSET',
    included: [
      { title: 'Une visite d’abord', text: 'Nous visitons ou étudions le bien en amont pour prévoir les pièces, les angles et la meilleure lumière pour chaque espace.' },
      { title: 'Jour et crépuscule', text: 'Les prises de vue suivent le soleil. Piscines et terrasses sont souvent plus belles à l’heure dorée ou au crépuscule.' },
      { title: 'Mise en scène sur place', text: 'De petits ajustements de mobilier, de linge et d’objets pour que chaque image soit nette et accueillante.' },
      { title: 'Retouche soignée', text: 'Fusion d’expositions pour les fenêtres et les intérieurs, couleurs fidèles et verticales droites.' },
    ],
    deliverables: ['Images retouchées en haute résolution', 'Versions web pour les annonces et les réseaux', 'Une sélection pour votre page d’accueil', 'Droits d’utilisation pour votre communication'],
    frameAlts: ['Piscine de patio sous une canopée tressée', 'Chambre baignée d’une douce lumière du matin', 'Cuisine en bois chaleureux et pierre', 'Détail d’intérieur'],
    faq: [
      { q: 'Combien d’images recevrons-nous ?', a: 'Cela dépend de la taille du bien et de son usage. Nous fixons ensemble une liste de prises de vue avant la séance, pour que vous sachiez à quoi vous attendre.' },
      { q: 'Travaillez-vous en dehors de Marrakech ?', a: 'Oui. Nous sommes basés à Marrakech et nous nous déplaçons dans tout le Maroc pour nos projets.' },
      { q: 'Pouvons-nous utiliser les images sur Airbnb et Booking ?', a: 'Oui. Vous recevez des versions adaptées aux plateformes de location, à votre site et aux réseaux sociaux.' },
    ],
  },
  videography: {
    slug: 'videographie',
    eyebrow: 'MOUVEMENT',
    title: 'Vidéographie',
    summary: 'Des films commerciaux et immobiliers qui parcourent un bien et donnent la sensation d’y être.',
    intro:
      'Un film peut faire ce qu’une photo ne peut pas : emmener quelqu’un du portail jusqu’à la terrasse et lui faire sentir l’échelle, la lumière et le calme d’un lieu. Chaque film est pensé comme une courte séquence, tourné en mouvements stabilisés et monté en musique.',
    subs: ['Commercial', 'Immobilier', 'Films'],
    coverAlt: 'Terrasse et piscine d’une villa, extrait d’un film OFFSET',
    included: [
      { title: 'Un storyboard', text: 'Un plan de tournage simple qui suit le parcours d’un hôte ou d’un acheteur dans le bien.' },
      { title: 'Mouvements stabilisés', text: 'Des mouvements de caméra lents et fluides, qui paraissent calmes et haut de gamme plutôt qu’agités.' },
      { title: 'Vues aériennes', text: 'Lorsque c’est autorisé, des plans de drone pour situer le bien dans son paysage.' },
      { title: 'Montage, étalonnage et musique', text: 'Un film fini, étalonné et monté sur une musique sous licence.' },
    ],
    deliverables: ['Un film principal en 16:9', 'Des versions verticales pour Reels et TikTok', 'De courtes boucles pour votre site', 'Des images fixes extraites du tournage'],
    frameAlts: ['Façade d’une villa contemporaine', 'Piscine et terrasse en fin de journée', 'Salon ouvert avec vue sur le jardin', 'Entrée d’une villa parmi les arbres'],
    faq: [
      { q: 'Quelle est la durée d’un film immobilier ?', a: 'La plupart des films principaux durent entre une et deux minutes, avec des versions verticales plus courtes pour les réseaux sociaux.' },
      { q: 'Photo et vidéo peuvent-elles se faire le même jour ?', a: 'Souvent, oui. Les combiner fait gagner du temps sur place et garde un rendu cohérent.' },
      { q: 'Fournissez-vous la musique ?', a: 'Oui. Nous utilisons des morceaux sous licence pour que le film puisse être publié sur vos canaux.' },
    ],
  },
  websites: {
    slug: 'creation-site-web',
    eyebrow: 'DIGITAL',
    title: 'Création de site web',
    summary: 'Des sites web distinctifs pour l’immobilier et les entreprises, conçus pour être trouvés grâce au SEO.',
    intro:
      'De belles images méritent un bel écrin. Nous concevons et développons des sites rapides et distinctifs pour des biens, des agences et des entreprises, afin que vos photos et vos films soient mis en valeur et que l’on vous trouve dans les moteurs de recherche.',
    subs: ['Immobilier', 'Entreprise', 'SEO'],
    coverAlt: 'Salon ouvert photographié pour un site immobilier',
    included: [
      { title: 'Un design autour de vos images', text: 'Des mises en page qui laissent la place aux photos et aux films, avec une typographie et des espaces réfléchis.' },
      { title: 'Des bases solides pour le référencement', text: 'Une structure propre, des pages rapides, des contenus lisibles et les fondamentaux techniques attendus par les moteurs de recherche.' },
      { title: 'Facile à mettre à jour', text: 'Un site que vous pouvez faire vivre, en ajoutant biens, projets ou articles sans difficulté.' },
      { title: 'Pensé pour tous les écrans', text: 'Chaque page est conçue et testée sur mobile avec autant de soin que sur ordinateur.' },
    ],
    deliverables: ['Un site web sur mesure', 'Le paramétrage SEO des pages', 'L’optimisation des images et des vidéos', 'La mise en ligne et la prise en main'],
    frameAlts: ['Salon avec vue sur le jardin', 'Piscine de patio sous une canopée tressée', 'Chambre baignée d’une douce lumière du matin', 'Façade d’une villa contemporaine'],
    faq: [
      { q: 'Faut-il de nouvelles photos pour le site ?', a: 'Pas toujours, mais un site construit autour d’images récentes et cohérentes est plus fort. Nous pouvons prévoir les deux ensemble.' },
      { q: 'Le site fonctionnera-t-il bien sur mobile ?', a: 'Oui. La plupart des visiteurs arrivent depuis un téléphone : les versions mobiles sont conçues en premier, pas adaptées à la fin.' },
      { q: 'Pouvez-vous nous aider à être trouvés sur Google ?', a: 'Chaque site repose sur de solides bases SEO : structure, rapidité, métadonnées et contenus qui répondent à de vraies questions.' },
    ],
  },
  seo: {
    slug: 'referencement-seo',
    eyebrow: 'RECHERCHE',
    title: 'Référencement SEO',
    summary: 'Un référencement qui aide les villas, riads et professionnels de l’immobilier à Marrakech à être trouvés sur Google.',
    intro:
      'De belles images ne servent que si on les voit. Nous améliorons la place de votre site et de votre activité dans les résultats de recherche : la santé technique du site, les pages et les mots qui correspondent aux recherches, et les signaux locaux qui vous placent sur la carte à Marrakech.',
    subs: ['SEO local', 'SEO technique', 'Contenu'],
    coverAlt: 'Architecture d’une villa contemporaine à Marrakech',
    included: [
      { title: 'Un audit d’abord', text: 'Nous analysons votre site, son positionnement actuel et vos concurrents pour repérer les gains les plus nets.' },
      { title: 'Corrections techniques', text: 'Vitesse, structure, indexation, métadonnées et données structurées, corrigées à la source.' },
      { title: 'Présence locale', text: 'Fiche Google Business Profile, informations cohérentes et avis, pour apparaître dans les résultats locaux et sur Maps.' },
      { title: 'Des contenus qui répondent', text: 'Des pages et des articles écrits autour des vraies questions des acheteurs et des voyageurs, en français et en anglais.' },
    ],
    deliverables: ['Un audit SEO avec des priorités claires', 'Les corrections techniques sur votre site', 'La création ou la révision de votre fiche Google', 'Un plan de contenu pour les mois à venir'],
    frameAlts: ['Piscine de patio sous une canopée tressée', 'Salon avec vue sur le jardin', 'Terrasse et piscine d’une villa', 'Détail d’intérieur'],
    faq: [
      { q: 'Combien de temps faut-il pour voir des résultats ?', a: 'Le SEO se construit sur des mois, pas des jours. Les corrections techniques peuvent aider vite ; le contenu et la visibilité locale progressent avec le temps.' },
      { q: 'Travaillez-vous sur des sites que vous n’avez pas créés ?', a: 'Oui. Nous commençons par un audit de votre site actuel et travaillons avec l’existant autant que possible.' },
      { q: 'Optimisez-vous en français et en anglais ?', a: 'Oui. Au Maroc, beaucoup de recherches se font en français : nous rédigeons et optimisons les contenus dans les deux langues.' },
    ],
  },
  branding: {
    slug: 'identite-visuelle',
    eyebrow: 'IDENTITÉ',
    title: 'Identité visuelle',
    summary: 'Des identités visuelles pour villas, riads, hôtels et marques immobilières, pour que chaque image et chaque page vous ressemblent.',
    intro:
      'Une marque immobilière, c’est plus qu’un logo. Ce sont le nom, les couleurs, la typographie et le ton qui rendent un lieu reconnaissable, sur une annonce, un site ou une plaque à l’entrée. Nous créons des identités qui s’accordent naturellement avec nos photos et nos films.',
    subs: ['Logo', 'Identité visuelle', 'Charte graphique'],
    coverAlt: 'Détail d’intérieur en matières naturelles',
    included: [
      { title: 'Découverte', text: 'Nous comprenons ce qui rend le lieu ou l’entreprise unique, et à qui il doit s’adresser.' },
      { title: 'Création de l’identité', text: 'Logo, palette de couleurs et typographie, conçus ensemble et testés à toutes les tailles.' },
      { title: 'Ton de voix', text: 'Quelques principes clairs sur la façon d’écrire de la marque, des annonces aux légendes des réseaux.' },
      { title: 'Charte graphique', text: 'Un guide court, pour que toute votre équipe utilise l’identité correctement.' },
    ],
    deliverables: ['Le logo dans tous les formats', 'Un système de couleurs et de typographies', 'Une charte graphique', 'Des modèles pour les annonces et les réseaux sociaux'],
    frameAlts: ['Entrée d’une villa parmi les arbres', 'Chambre baignée d’une douce lumière du matin', 'Piscine et terrasse en fin de journée', 'Salon ouvert avec vue sur le jardin'],
    faq: [
      { q: 'Pouvez-vous moderniser une marque existante ?', a: 'Oui. Nous pouvons affiner l’existant plutôt que tout recommencer, en gardant ce que les gens reconnaissent déjà.' },
      { q: 'Faut-il une identité avant un site web ?', a: 'C’est préférable. Une identité claire donne au site, aux photos et aux réseaux sociaux l’allure d’une seule marque.' },
      { q: 'Identité, photo et site peuvent-ils se faire ensemble ?', a: 'Oui. Les préparer ensemble garde tout cohérent et fait gagner du temps.' },
    ],
  },
  design: {
    slug: 'design-graphique',
    eyebrow: 'GRAPHISME',
    title: 'Design graphique',
    summary: 'Brochures, présentations et visuels pour les réseaux, qui présentent votre bien avec le même soin que les photos.',
    intro:
      'Une fois les images faites, il faut les faire travailler. Nous concevons les supports qui les portent : brochures immobilières, présentations commerciales, publications pour les réseaux et signalétique, mis en page avec le même calme et la même précision que le reste de notre travail.',
    subs: ['Print', 'Présentations', 'Réseaux sociaux'],
    coverAlt: 'Chambre baignée d’une douce lumière du matin',
    included: [
      { title: 'Brochures immobilières', text: 'Des brochures imprimées et numériques pour présenter une villa, un programme ou une collection de biens.' },
      { title: 'Présentations commerciales', text: 'Des présentations pour acheteurs, investisseurs ou partenaires, construites autour de vos meilleures images.' },
      { title: 'Visuels pour les réseaux', text: 'Des modèles de publications et de stories qui gardent votre fil cohérent et facile à faire vivre.' },
      { title: 'Fichiers prêts à imprimer', text: 'Des fichiers préparés pour votre imprimeur, avec les bons formats, marges et réglages de couleur.' },
    ],
    deliverables: ['Une brochure ou une présentation mise en page', 'Des modèles pour les réseaux sociaux', 'Des fichiers prêts pour l’impression et le web', 'Les fichiers sources modifiables sur demande'],
    frameAlts: ['Cuisine en bois chaleureux et pierre', 'Façade d’une villa contemporaine', 'Piscine de patio sous une canopée tressée', 'Terrasse et piscine d’une villa'],
    faq: [
      { q: 'Pouvez-vous utiliser nos photos existantes ?', a: 'Oui, si la qualité le permet. Nous vous dirons franchement si une nouvelle séance ferait une vraie différence.' },
      { q: 'Préparez-vous les fichiers pour l’impression ?', a: 'Oui. Vous recevez des fichiers prêts à imprimer, avec les formats et réglages de couleur adaptés à votre imprimeur.' },
      { q: 'Les supports peuvent-ils être en français et en anglais ?', a: 'Oui. Nous les concevons dans une langue ou dans les deux.' },
    ],
  },
};

const build = (words: Record<ServiceKey, Words>): Service[] =>
  media.map((m) => {
    const { frameAlts, ...w } = words[m.key];
    return { ...m, ...w, frames: m.frames.map((image, i) => ({ image, alt: frameAlts[i] })) };
  });

const byLang: Record<Lang, Service[]> = { en: build(en), fr: build(fr) };

export const getServices = (lang: Lang = 'en') => byLang[lang];
/** English services, kept for existing imports. */
export const services = byLang.en;

const processByLang: Record<Lang, { step: string; title: string; text: string }[]> = {
  en: [
    { step: '01', title: 'Conversation', text: 'We learn about the property, the audience and what the images or site need to achieve.' },
    { step: '02', title: 'Plan', text: 'A shot list, storyboard or site outline, with timing agreed before anything starts.' },
    { step: '03', title: 'Create', text: 'The shoot or the build, handled with care for the space and the people in it.' },
    { step: '04', title: 'Deliver', text: 'Finished files or a live site, ready to use, with everything you need to publish.' },
  ],
  fr: [
    { step: '01', title: 'Échange', text: 'Nous découvrons le bien, son public et ce que les images ou le site doivent accomplir.' },
    { step: '02', title: 'Préparation', text: 'Une liste de prises de vue, un storyboard ou une arborescence, avec un calendrier validé avant de commencer.' },
    { step: '03', title: 'Création', text: 'La séance ou le développement, menés avec soin pour le lieu et les personnes qui y vivent.' },
    { step: '04', title: 'Livraison', text: 'Des fichiers finis ou un site en ligne, prêts à l’emploi, avec tout ce qu’il faut pour publier.' },
  ],
};

export const getProcess = (lang: Lang = 'en') => processByLang[lang];
export const process = processByLang.en;
