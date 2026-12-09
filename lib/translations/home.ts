import type { BaseLanguage as Language } from '../hooks/useTranslation';

type HomeTranslations = {
  menuHighlights: any;
  nav: { home: string; about: string; services: string; menus: string; contact: string; connect: string; order: string };
  hero: { title: string; subtitle: string; cta: string };
  errors: { menusLoadFailed: string };
  quickMenu: {
    title: string;
    description: string;
    categories: { title: string; description: string }[];
  };
  exclusivity: {
    subtitle: string;
    title: string;
    text: string;
    stats: { number: string; label: string }[];
    badge: { title: string; subtitle: string };
  };
  company: {
    subtitle: string;
    title: string;
    text: string;
    badge: { title: string; subtitle: string };
    review: { ratingLabel: string; quote: string; author: string };
    values: {
      mission: { title: string; subtitle: string; description: string };
      vision: { title: string; subtitle: string; description: string };
      excellence: { title: string; subtitle: string; description: string };
      community: { title: string; subtitle: string; description: string };
    };
  };
  menuShowcase: {
    title: string;
    description: string;
    items: {
      name: string;
      category: string;
      price: string;
      description: string;
      image?: string;
      popular?: boolean;
      featured?: boolean;
    }[];
    badges: { popular: string; featured: string };
    viewDetails: string;
    exploreFull: string;
  };
  passion: {
    subtitle: string;
    title: string;
    text: string;
    skills: { title: string; description: string }[];
    cta: string;
  };
  journey: { title: string; milestones: { title: string; date: string; description: string }[] };
  services: { title: string; subtitle: string; items: { title: string; description: string; icon?: string }[]; cta: string };
  menus: {
    priceLabel: string;
    includes: string;
    noItems: string;
    loading: string;
    categoryAll: any;
    viewDetails: any;
    exploreFull: any; title: string; description: string; items: { name: string; desc: string; price?: string }[]; cta: string
};
  testimonials: { title: string; items: { quote: string; name: string; role: string }[] };
  brandBanner: { title: string; subtitle: string };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    contactTitle: string;
    contact: { phone: string; email: string; location: string };
    hoursTitle: string;
    hours: { weekdays: string; saturday: string; sunday: string };
    copyright: string;
  };
};

const en: HomeTranslations = {
  nav: { home: 'Home', about: 'About', services: 'Services', menus: 'Menus', contact: 'Contact', connect: 'Connect', order: 'Order' },
  hero: {
    title: 'Culinary excellence for unforgettable events',
    subtitle: 'Tailored catering, thoughtful service, and bold flavors for every occasion.',
    cta: 'Plan your event',
  },
  errors: {
    menusLoadFailed: 'Unable to load menus right now.',
  },
  quickMenu: {
    title: 'Popular picks',
    description: 'Choose a starting point or build your own experience.',
    categories: [
      { title: "Chef's tasting", description: 'Seasonal highlights' },
      { title: 'Private dining', description: 'Intimate gatherings' },
      { title: 'Business events', description: 'Polished service' },
      { title: 'Celebrations', description: 'Make it memorable' },
    ],
  },
  exclusivity: {
    subtitle: 'Signature approach',
    title: 'Elevated catering without compromise',
    text: 'From menu design to on-site execution, we obsess over the details so you can enjoy the moment.',
    stats: [
      { number: '500+', label: 'Events served' },
      { number: '4.9/5', label: 'Client rating' },
      { number: '30+', label: 'Team members' },
    ],
    badge: { title: 'Trusted partner', subtitle: 'End-to-end support' },
  },
  company: {
    subtitle: 'Crafted for you',
    title: 'Hospitality-first mindset',
    text: 'We combine fine dining techniques with warm, attentive service so guests feel cared for.',
    badge: { title: 'Premium service', subtitle: 'Discreet & reliable' },
    review: { ratingLabel: 'Client feedback', quote: '"Flawless execution and beautiful cuisine."', author: 'Event partner' },
    values: {
      mission: { title: 'Mission', subtitle: 'Delight every guest', description: 'Designing experiences that bring people together.' },
      vision: { title: 'Vision', subtitle: 'Raise the bar', description: 'Setting new standards for modern catering.' },
      excellence: { title: 'Excellence', subtitle: 'Precision & care', description: 'Quality ingredients, expert chefs, perfect timing.' },
      community: { title: 'Community', subtitle: 'People first', description: 'Building lasting relationships with clients and teams.' },
    },
  },
  menuShowcase: {
    title: 'Featured menus',
    description: 'Curated selections that guests love.',
    items: [
      {
        name: 'Seasonal Signature',
        category: "Chef's pick",
        price: 'from 200 TND',
        description: 'Five-course tasting with seasonal highlights.',
        popular: true,
        featured: true,
      },
      {
        name: 'Garden Fresh',
        category: 'Vegetarian',
        price: 'from 150 TND',
        description: 'Vibrant vegetarian dishes packed with flavor.',
        featured: true,
      },
      {
        name: 'Business Classic',
        category: 'Corporate',
        price: 'from 170 TND',
        description: 'Elegant options for meetings and receptions.',
      },
    ],
    badges: { popular: 'Popular', featured: 'Featured' },
    viewDetails: 'View details',
    exploreFull: 'Explore all menus',
  },
  passion: {
    subtitle: 'Chef-led',
    title: 'Modern technique, generous hospitality',
    text: 'Our kitchen team blends innovation with comfort - beautiful and delicious.',
    skills: [
      { title: 'Menu design', description: 'Aligned with your theme and guests.' },
      { title: 'Dietary needs', description: 'Thoughtful options for every requirement.' },
      { title: 'Logistics', description: 'On-time delivery and coordinated service.' },
    ],
    cta: 'Meet the team',
  },
  journey: {
    title: 'How we work',
    milestones: [
      { title: 'Discovery', date: 'Step 1', description: 'We understand your goals and guests.' },
      { title: 'Concept', date: 'Step 2', description: 'Menus and experience tailored to you.' },
      { title: 'Tasting', date: 'Step 3', description: 'Optional tasting and refinements.' },
      { title: 'Execution', date: 'Step 4', description: 'Seamless delivery on event day.' },
    ],
  },
  services: {
    title: 'Service formats',
    subtitle: 'Tailored experiences for every occasion.',
    items: [
      { title: 'Full-service catering', description: 'Events with staff on site.' },
      { title: 'Drop-off', description: 'Beautifully packaged and ready to serve.' },
      { title: 'Bar & drinks', description: 'Wine, cocktails, and pairings.' },
    ],
    cta: 'View all services',
  },
  menus: {
    title: 'Menu snapshots',
    description: 'A quick peek at what\'s cooking: compact, curated, ready to order.',
    items: [
      { name: 'Brunch Social', desc: 'Breakfast favorites and warm dishes.' },
      { name: 'Evening Soiree', desc: 'Finger food and elegant mains.' },
      { name: 'Family Style', desc: 'Shared platters for lively tables.' },
    ],
    cta: 'Browse menus',
    priceLabel: '',
    includes: '',
    noItems: '',
    loading: '',
    categoryAll: undefined,
    viewDetails: undefined,
    exploreFull: undefined
  },
  testimonials: {
    title: 'What clients say',
    items: [
      { quote: 'Professional, responsive, and delicious.', name: 'Sami B.', role: 'Corporate client' },
      { quote: 'Guests talked about it for weeks.', name: 'Nadia K.', role: 'Host' },
    ],
  },
  brandBanner: { title: 'Trusted by leading brands', subtitle: 'Events, offsites, launches, and celebrations.' },
  footer: {
    tagline: 'Unforgettable culinary experiences.',
    quickLinksTitle: 'Quick Links',
    contactTitle: 'Contact',
    contact: { phone: '+49 345 1234567', email: 'info@la-cannelle.de', location: 'Halle (Saale), Deutschland' },
    hoursTitle: 'Hours',
    hours: { weekdays: 'Mon - Fri: 9:00 - 18:00', saturday: 'Sat: 10:00 - 16:00', sunday: 'Sun: Closed' },
    copyright: '© 2026 La Cannelle Catering GmbH. All rights reserved.',
  },
  menuHighlights: undefined
};

const fr: HomeTranslations = {
  nav: {
    home: 'Accueil',
    about: 'À propos',
    services: 'Services',
    menus: 'Menus',
    contact: 'Contact',
    connect: 'Connexion',
    order: 'Commander',
  },
  hero: {
    title: 'L\'excellence culinaire pour des événements inoubliables',
    subtitle: 'Traiteur sur mesure, service attentionné et saveurs audacieuses pour chaque occasion.',
    cta: 'Planifier votre événement',
  },
  errors: {
    menusLoadFailed: 'Impossible de charger les menus pour le moment.',
  },
  quickMenu: {
    title: 'Sélections populaires',
    description: 'Choisissez un point de départ ou composez votre propre expérience.',
    categories: [
      { title: 'Dégustation du chef', description: 'Spécialités de saison' },
      { title: 'Dîner privé', description: 'Réceptions intimistes' },
      { title: 'Événements corporate', description: 'Service impeccable' },
      { title: 'Célébrations', description: 'Des moments mémorables' },
    ],
  },
  exclusivity: {
    subtitle: 'Notre signature',
    title: 'Un traiteur d\'exception, sans compromis',
    text: 'De la conception du menu à l\'exécution sur site, nous soignons chaque détail pour que vous profitiez pleinement du moment.',
    stats: [
      { number: '500+', label: 'Événements réalisés' },
      { number: '4,9/5', label: 'Satisfaction client' },
      { number: '30+', label: 'Membres de l\'équipe' },
    ],
    badge: { title: 'Partenaire de confiance', subtitle: 'Accompagnement complet' },
  },
  company: {
    subtitle: 'Conçu pour vous',
    title: 'L\'hospitalité avant tout',
    text: 'Nous allions techniques de haute cuisine et service chaleureux pour que chaque convive se sente privilégié.',
    badge: { title: 'Service premium', subtitle: 'Discret et fiable' },
    review: { ratingLabel: 'Avis client', quote: '"Une exécution impeccable et une cuisine magnifique."', author: 'Partenaire événementiel' },
    values: {
      mission: { title: 'Mission', subtitle: 'Enchanter chaque convive', description: 'Créer des expériences qui rassemblent les gens.' },
      vision: { title: 'Vision', subtitle: 'Repousser les limites', description: 'Établir de nouveaux standards pour le traiteur moderne.' },
      excellence: { title: 'Excellence', subtitle: 'Précision et soin', description: 'Ingrédients de qualité, chefs experts, timing parfait.' },
      community: { title: 'Communauté', subtitle: 'L\'humain d\'abord', description: 'Construire des relations durables avec nos clients et équipes.' },
    },
  },
  menuShowcase: {
    title: 'Menus à la une',
    description: 'Des sélections raffinées plébiscitées par nos convives.',
    items: [
      {
        name: 'Signature de saison',
        category: 'Choix du chef',
        price: 'à partir de 200 TND',
        description: 'Dégustation en cinq services avec les temps forts de la saison.',
        popular: true,
        featured: true,
      },
      {
        name: 'Fraîcheur du jardin',
        category: 'Végétarien',
        price: 'à partir de 150 TND',
        description: 'Plats végétariens colorés et savoureux.',
        featured: true,
      },
      {
        name: 'Business Classic',
        category: 'Corporate',
        price: 'à partir de 170 TND',
        description: 'Options élégantes pour réunions et réceptions.',
      },
    ],
    badges: { popular: 'Populaire', featured: 'Recommandé' },
    viewDetails: 'Voir les détails',
    exploreFull: 'Explorer tous les menus',
  },
  passion: {
    subtitle: 'Guidé par nos chefs',
    title: 'Technique moderne, hospitalité généreuse',
    text: 'Notre équipe de cuisine allie innovation et convivialité — beau et délicieux à la fois.',
    skills: [
      { title: 'Conception de menus', description: 'En accord avec votre thème et vos convives.' },
      { title: 'Régimes spéciaux', description: 'Des options soignées pour chaque besoin.' },
      { title: 'Logistique', description: 'Livraison ponctuelle et service coordonné.' },
    ],
    cta: 'Rencontrer l\'équipe',
  },
  journey: {
    title: 'Notre méthode',
    milestones: [
      { title: 'Découverte', date: 'Étape 1', description: 'Comprendre vos objectifs et vos invités.' },
      { title: 'Conception', date: 'Étape 2', description: 'Menus et expérience adaptés à vos souhaits.' },
      { title: 'Dégustation', date: 'Étape 3', description: 'Dégustation optionnelle et ajustements.' },
      { title: 'Exécution', date: 'Étape 4', description: 'Réalisation impeccable le jour J.' },
    ],
  },
  services: {
    title: 'Formats de service',
    subtitle: 'Des expériences sur mesure pour chaque occasion.',
    items: [
      { title: 'Traiteur complet', description: 'Événements avec équipe sur place.' },
      { title: 'Livraison', description: 'Emballé avec soin, prêt à servir.' },
      { title: 'Bar & boissons', description: 'Vins, cocktails et accords.' },
    ],
    cta: 'Voir tous les services',
  },
  menus: {
    title: 'Aperçu des menus',
    description: 'Un coup d\'œil sur notre cuisine : compact, raffiné, prêt à commander.',
    items: [
      { name: 'Brunch Convivial', desc: 'Classiques du petit-déjeuner et plats chauds.' },
      { name: 'Soirée Élégante', desc: 'Amuse-bouches et plats raffinés.' },
      { name: 'À Partager', desc: 'Plateaux à partager pour des tables animées.' },
    ],
    cta: 'Parcourir les menus',
    priceLabel: '',
    includes: '',
    noItems: '',
    loading: '',
    categoryAll: undefined,
    viewDetails: undefined,
    exploreFull: undefined
  },
  testimonials: {
    title: 'Ce que disent nos clients',
    items: [
      { quote: 'Professionnel, réactif et délicieux.', name: 'Sami B.', role: 'Client corporate' },
      { quote: 'Les invités en parlaient encore des semaines après.', name: 'Nadia K.', role: 'Hôte' },
    ],
  },
  brandBanner: { title: 'La confiance des grandes marques', subtitle: 'Événements, séminaires, lancements et célébrations.' },
  footer: {
    tagline: 'L\'éclat du goût, livré avec soin.',
    quickLinksTitle: 'Liens rapides',
    contactTitle: 'Contact',
    contact: { phone: '+49 345 1234567', email: 'info@la-cannelle.de', location: 'Halle (Saale), Deutschland' },
    hoursTitle: 'Horaires',
    hours: { weekdays: 'Lun - Ven : 9h00 - 18h00', saturday: 'Sam : 10h00 - 16h00', sunday: 'Dim : Fermé' },
    copyright: '© 2026 La Cannelle Catering GmbH. Tous droits réservés.',
  },
  menuHighlights: undefined
};

export const homeTranslations: Record<Language, HomeTranslations> = {
  EN: en,
  FR: fr,
};
