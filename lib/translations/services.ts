import type { BaseLanguage as Language } from '../hooks/useTranslation';

const en = {
  labels: {
    whatWeOffer: 'What We Offer:',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    menus: 'Menus',
    contact: 'Contact',
    connect: 'Connect',
    order: 'Order Now',
  },
  footer: {
    quickLinks: 'Quick Links',
    contact: 'Contact',
    followUs: 'Follow Us',
    brandTitle: 'La Cannelle',
    brandTagline: 'Creating unforgettable culinary experiences',
    contactPhone: '+49 345 1234567',
    contactEmail: 'info@la-cannelle.de',
    contactAddress: 'Halle (Saale), Deutschland',
    hoursTitle: 'Hours',
    hoursWeekdays: 'Monday - Friday: 9am - 6pm',
    hoursSaturday: 'Saturday: 9am - 6pm',
    hoursSunday: 'Sunday: Closed',
    copyright: '© 2026 La Cannelle Catering GmbH. All rights reserved.',
  },
  hero: {
    title: 'Our Services',
    subtitle: 'Tailored catering solutions for every occasion',
  },
  officeCatering: {
    title: 'Office Catering',
    subtitle: 'Fuel Your Team with Excellence',
    description:
      'Keep your team energized and productive with our professional office catering services. From daily lunch deliveries to breakfast meetings and afternoon refreshments, we provide fresh, delicious meals that fit seamlessly into your workday.',
    features: [
      'Daily meal delivery programs',
      'Breakfast meetings and coffee service',
      'Healthy lunch options',
      'Custom dietary accommodations',
      'Flexible scheduling and ordering',
      'Professional presentation',
    ],
  },
  eventCatering: {
    title: 'Event Catering',
    subtitle: 'Memorable Moments, Exceptional Food',
    description:
      "Make your special event unforgettable with our comprehensive event catering services. Whether it's a birthday celebration, anniversary, or any milestone, we create culinary experiences that leave lasting impressions.",
    features: [
      'Customized menus for any occasion',
      'Full-service event coordination',
      'Professional staff and service',
      'Elegant presentation and setup',
      'Accommodates all group sizes',
      'Themed catering options',
    ],
  },
  weddings: {
    title: 'Weddings',
    subtitle: 'Your Perfect Day, Perfectly Catered',
    description:
      'Your wedding day deserves nothing but perfection. Our dedicated wedding catering team works closely with you to create a bespoke dining experience that reflects your style and taste, ensuring every guest is delighted.',
    features: [
      'Personalized menu consultations',
      'Tasting sessions for the couple',
      'Full bar service available',
      'Elegant plating and presentation',
      'Experienced wedding staff',
      'Coordination with venue and vendors',
    ],
  },
  corporateEvents: {
    title: 'Corporate Events',
    subtitle: 'Impress Your Clients and Team',
    description:
      "Elevate your corporate gatherings with our professional catering services. From intimate board meetings to large-scale conferences, we deliver sophisticated dining experiences that reflect your company's excellence.",
    features: [
      'Executive lunch and dinner service',
      'Conference and seminar catering',
      'Product launches and celebrations',
      'Networking events and receptions',
      'Professional presentation',
      'Dietary restrictions accommodated',
    ],
  },
  cta: {
    title: 'Ready to Get Started?',
    subtitle: 'Let us bring your vision to life with exceptional catering',
    button: 'Order Now',
  },
  employeeCatering: {
      title: "Employee Catering",
      subtitle: "Boost Productivity and Team Morale",
      description: "Keep your team energized and satisfied with our employee catering services. We deliver delicious and nutritious meals that promote a positive work environment.",
      features: [
        "Daily fresh meal deliveries",
        "Varied menu options for every taste",
        "Special dietary accommodations",
        "Regular snacks and beverage supply",
        "Team lunch packages",
        "Cost-effective solutions for companies"
      ]
  },
};

const fr: typeof en = {
  labels: {
    whatWeOffer: 'Ce que nous proposons :',
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    services: 'Services',
    menus: 'Menus',
    contact: 'Contact',
    connect: 'Espace client',
    order: 'Commander',
  },
  footer: {
    quickLinks: 'Liens rapides',
    contact: 'Contact',
    followUs: 'Suivez-nous',
    brandTitle: 'La Cannelle',
    brandTagline: 'Des expériences culinaires inoubliables',
    contactPhone: '+49 345 1234567',
    contactEmail: 'info@la-cannelle.de',
    contactAddress: 'Halle (Saale), Deutschland',
    hoursTitle: 'Horaires',
    hoursWeekdays: 'Lundi - Vendredi : 9h - 18h',
    hoursSaturday: 'Samedi : 9h - 18h',
    hoursSunday: 'Dimanche : Fermé',
    copyright: '© 2026 La Cannelle Catering GmbH. Tous droits réservés.',
  },
  hero: {
    title: 'Nos services',
    subtitle: 'Des solutions traiteur sur mesure pour chaque occasion',
  },
  officeCatering: {
    title: 'Traiteur de bureau',
    subtitle: 'L\'énergie de l\'excellence pour votre équipe',
    description:
      'Gardez votre équipe dynamique et productive grâce à nos services traiteur professionnels pour le bureau. Des déjeuners quotidiens aux petits-déjeuners d\'affaires et collations, nous proposons des repas frais et délicieux qui s\'intègrent parfaitement à votre journée de travail.',
    features: [
      'Programmes de livraison de repas quotidiens',
      'Petits-déjeuners d\'affaires et service café',
      'Options déjeuner équilibrées',
      'Adaptations diététiques personnalisées',
      'Planification et commande flexibles',
      'Présentation professionnelle',
    ],
  },
  eventCatering: {
    title: 'Traiteur événementiel',
    subtitle: 'Des moments mémorables, une cuisine d\'exception',
    description:
      'Rendez votre événement inoubliable avec nos services traiteur complets. Qu\'il s\'agisse d\'un anniversaire ou d\'une célébration, nous créons des expériences culinaires qui marquent les esprits.',
    features: [
      'Menus personnalisés pour chaque occasion',
      'Coordination événementielle complète',
      'Personnel et service professionnels',
      'Présentation et mise en place élégantes',
      'Adapté à toutes les tailles de groupe',
      'Options traiteur à thème',
    ],
  },
  weddings: {
    title: 'Mariages',
    subtitle: 'Votre jour parfait, parfaitement servi',
    description:
      'Votre jour de mariage mérite la perfection. Notre équipe traiteur dédiée travaille en étroite collaboration avec vous pour créer une expérience gastronomique sur mesure qui reflète votre style et vos goûts.',
    features: [
      'Consultations menu personnalisées',
      'Séances de dégustation pour le couple',
      'Service bar complet disponible',
      'Dressage et présentation élégants',
      'Personnel de mariage expérimenté',
      'Coordination avec le lieu et les prestataires',
    ],
  },
  corporateEvents: {
    title: 'Événements d\'entreprise',
    subtitle: 'Impressionnez vos clients et votre équipe',
    description:
      'Sublimez vos réunions d\'entreprise avec nos services traiteur professionnels. Des réunions de direction aux grandes conférences, nous offrons des expériences gastronomiques raffinées à la hauteur de votre excellence.',
    features: [
      'Service déjeuner et dîner exécutif',
      'Traiteur conférence et séminaire',
      'Lancements de produits et célébrations',
      'Événements networking et réceptions',
      'Présentation professionnelle',
      'Prise en charge des restrictions alimentaires',
    ],
  },
  cta: {
    title: 'Prêt à commencer ?',
    subtitle: 'Donnons vie à votre vision avec un traiteur d\'exception',
    button: 'Commander',
  },
  employeeCatering: {
      title: "Restauration d'entreprise",
      subtitle: "Boostez la productivité et le moral de l'équipe",
      description: "Gardez votre équipe dynamique et satisfaite avec nos services de restauration d'entreprise. Nous livrons des repas délicieux et nutritifs qui favorisent un environnement de travail positif.",
      features: [
        "Livraisons quotidiennes de repas frais",
        "Options de menu variées pour tous les goûts",
        "Adaptations diététiques spéciales",
        "Approvisionnement régulier en snacks et boissons",
        "Formules déjeuner d'équipe",
        "Solutions économiques pour les entreprises"
      ]
  },
};

export const servicesTranslations: Record<Language, typeof en> = {
  EN: en,
  FR: fr,
};
