// Tous les textes et liens du site. Contenu provisoire, à valider avec Lucas.
// \u00a0 = espace insécable (évite un « ? » seul en début de ligne).

export const site = {
  name: 'Tanjiroad',
  title: 'Tanjiroad – Voyage, randonnée et photographie',
  description:
    "Portfolio de Tanjiroad : carnets de voyage, randonnées et photographies en France et dans le monde.",
};

export const nav = [
  { label: 'À propos', href: '/#a-propos' },
  { label: 'Voyages', href: '/voyages' },
  { label: 'Photographie', href: '/photographie' },
  { label: 'Contact', href: '/#contact' },
];

export const hero = {
  eyebrow: 'Voyage randonnée & photographie',
  title: 'Born to explore.',
  subtitle: "J'explore la planète à travers ma caméra",
  imageAlt: 'Lucas, capuche sur la tête et visage couvert, devant des montagnes enneigées',
  primary: { label: 'Découvrir mes voyages', href: '/voyages' },
  secondary: { label: 'Photographie', href: '/photographie' },
};

export const about = {
  eyebrow: '01 — À propos',
  title: 'Qui se cache derrière la caméra\u00a0?',
  text: "Depuis 2021, j'ai pu commencer à faire ce que j'aime\u00a0: voyager. Avec aujourd'hui plus d'une centaine de randonnées en France et dans le monde, la randonnée est mon activité préférée pour découvrir les montagnes françaises et explorer un pays en profondeur.",
  imageAlt: 'Lucas debout dans un sac de couchage vert, sur un sommet enneigé face aux montagnes',
};

export const travels = {
  eyebrow: '02 — Voyages',
  title: 'Carnets',
};

export const gallery = {
  eyebrow: '03 — Photographie',
  title: 'Galerie',
  text: 'Voici quelques captures de mes instants préférés',
  linkLabel: 'Voir toute la galerie',
  href: '/photographie',
};

export const travelsPage = {
  title: 'Carnets de voyages',
};

export const galleryPage = {
  title: 'Galerie',
};

export const contact = {
  eyebrow: '04 — Contact',
  title: 'Une idée de collab\u00a0? Parlons-en.',
  emailTitle: 'E-mail',
  email: 'lucas.aissaoui@outlook.fr',
  socialsTitle: 'Mes réseaux',
  socials: [
    { name: 'TikTok', handle: '@tanjiro69dz', href: 'https://www.tiktok.com/@tanjiro69dz' },
    { name: 'Instagram', handle: '@tanjiroad69', href: 'https://www.instagram.com/tanjiroad69/' },
    { name: 'YouTube', handle: '@tanjiroad547', href: 'https://www.youtube.com/@tanjiroad547' },
  ],
};

export const footer = {
  links: [
    { label: 'Mentions légales', href: '/mentions-legales' },
    { label: 'Confidentialité', href: '/confidentialite' },
  ],
};
