import type { BaseLanguage as Language } from '../hooks/useTranslation';

type AboutContent = {
  nav: { services: string; menus: string; contact: string; connect: string; order: string };
  hero: { title: string; subtitle: string };
  story: { title: string; content: string[] };
  valuesSection: { title: string; subtitle: string };
  values: {
    passion: { title: string; subtitle: string; description: string };
    exclusivity: { title: string; subtitle: string; description: string };
    company: { title: string; subtitle: string; description: string };
  };
  team: { title: string; items: { name: string; role: string }[] };
  services: { title: string; items: { title: string; description: string }[] };
  contact: { title: string; address: string; phone: string; mobile: string; email: string };
  contactLabels: { address: string; phone: string; email: string };
  cta: { title: string; subtitle: string; button: string };
  quoteModal: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    phone: string;
    eventType: string;
    eventTypePlaceholder: string;
    eventDate: string;
    guests: string;
    message: string;
    submit: string;
    cancel: string;
    eventTypes: string[];
  };
  alerts: { quoteSubmitted: string };
  footer: { quickLinks: string; contact: string; followUs: string };
  body: { style: string };
};

type AboutTranslations = Record<Language, AboutContent>;

export const aboutTranslations: AboutTranslations = {
  EN: {
    nav: { services: 'Services', menus: 'Menus', contact: 'Contact', connect: 'Connect', order: 'Order' },
    hero: { title: 'About Us', subtitle: 'Crafting culinary excellence since our inception' },
    story: {
      title: 'Our Story',
      content: [
        'We partner closely with clients to understand their vision and deliver bespoke experiences.',
        'Chefs craft seasonal menus that balance flavor, presentation, and dietary needs.',
        'From intimate gatherings to large events, every detail is handled with care.',
      ],
    },
    valuesSection: {
      title: 'Our values',
      subtitle: 'What guides our work and guest experience.',
    },
    values: {
      passion: { title: 'Passion', subtitle: 'Heart in every dish', description: 'Love for food and service drives everything we do.' },
      exclusivity: { title: 'Exclusivity', subtitle: 'Private experiences', description: 'Private, bespoke experiences crafted for your occasion.' },
      company: { title: 'Trusted Partner', subtitle: 'Your reliable ally', description: 'A dedicated team focused on your success.' },
    },
    team: {
      title: 'Our Team',
      items: [
        { name: 'Head Chef', role: 'Culinary Direction' },
        { name: 'Event Manager', role: 'Planning & Coordination' },
        { name: 'Pastry Lead', role: 'Desserts & Baking' },
        { name: 'Service Lead', role: 'Front-of-house excellence' },
      ],
    },
    services: {
      title: 'What we offer',
      items: [
        { title: 'Personalized Service', description: 'Tailored menus and attentive coordination.' },
        { title: 'Creative Menus', description: 'Innovative dishes inspired by seasonal ingredients.' },
        { title: 'Reliable Delivery', description: 'Professional team ensuring timely service.' },
      ],
    },
    contact: {
      title: 'Get in touch',
      address: 'Halle (Saale), Deutschland',
      phone: '+49 345 1234567',
      mobile: '+49 345 1234567',
      email: 'info@la-cannelle.de',
    },
    contactLabels: {
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
    },
    cta: {
      title: 'Ready to plan your event?',
      subtitle: "Let's create an unforgettable experience together.",
      button: 'Start Now',
    },
    quoteModal: {
      title: 'Tell us about your event',
      subtitle: 'Share a few details so we can craft the perfect experience',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      eventType: 'Event Type',
      eventTypePlaceholder: 'Select Event Type',
      eventDate: 'Event Date',
      guests: 'Number of Guests',
      message: 'Tell us about your event...',
      submit: 'Submit Request',
      cancel: 'Cancel',
      eventTypes: ['Corporate Event', 'Wedding', 'Private Party', 'Conference', 'Product Launch', 'Other'],
    },
    alerts: {
      quoteSubmitted: 'Thank you for your quote request! We will contact you soon.',
    },
    footer: { quickLinks: 'Quick Links', contact: 'Contact', followUs: 'Follow Us' },
    body: { style: 'classic' },
  },
  FR: {
    nav: { services: 'Services', menus: 'Menus', contact: 'Contact', connect: 'Espace client', order: 'Commander' },
    hero: { title: 'À propos', subtitle: 'L\'excellence culinaire depuis notre création' },
    story: {
      title: 'Notre histoire',
      content: [
        'Nous travaillons étroitement avec nos clients pour comprendre leur vision et offrir des expériences sur mesure.',
        'Nos chefs élaborent des menus de saison qui équilibrent saveurs, présentation et besoins alimentaires.',
        'Des réceptions intimes aux grands événements, chaque détail est traité avec soin.',
      ],
    },
    valuesSection: {
      title: 'Nos valeurs',
      subtitle: 'Ce qui guide notre travail et l\'expérience de nos invités.',
    },
    values: {
      passion: { title: 'Passion', subtitle: 'Du cœur dans chaque plat', description: 'L\'amour de la cuisine et du service guide tout ce que nous faisons.' },
      exclusivity: { title: 'Exclusivité', subtitle: 'Des expériences privées', description: 'Des expériences privées et sur mesure, conçues pour votre occasion.' },
      company: { title: 'Partenaire de confiance', subtitle: 'Votre allié fiable', description: 'Une équipe dévouée, concentrée sur votre succès.' },
    },
    team: {
      title: 'Notre équipe',
      items: [
        { name: 'Chef cuisinier', role: 'Direction culinaire' },
        { name: 'Responsable événementiel', role: 'Planification & coordination' },
        { name: 'Chef pâtissier', role: 'Desserts & pâtisseries' },
        { name: 'Chef de salle', role: 'Service & accueil' },
      ],
    },
    services: {
      title: 'Ce que nous proposons',
      items: [
        { title: 'Service personnalisé', description: 'Des menus sur mesure et une coordination attentive.' },
        { title: 'Menus créatifs', description: 'Des plats innovants inspirés par les produits de saison.' },
        { title: 'Livraison fiable', description: 'Une équipe professionnelle assurant un service ponctuel.' },
      ],
    },
    contact: {
      title: 'Contactez-nous',
      address: 'Halle (Saale), Deutschland',
      phone: '+49 345 1234567',
      mobile: '+49 345 1234567',
      email: 'info@la-cannelle.de',
    },
    contactLabels: {
      address: 'Adresse',
      phone: 'Téléphone',
      email: 'E-mail',
    },
    cta: {
      title: 'Prêt à planifier votre événement ?',
      subtitle: 'Créons ensemble une expérience inoubliable.',
      button: 'Commencer',
    },
    quoteModal: {
      title: 'Parlez-nous de votre événement',
      subtitle: 'Partagez quelques détails pour que nous puissions créer l\'expérience parfaite',
      name: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Numéro de téléphone',
      eventType: 'Type d\'événement',
      eventTypePlaceholder: 'Sélectionnez le type d\'événement',
      eventDate: 'Date de l\'événement',
      guests: 'Nombre d\'invités',
      message: 'Parlez-nous de votre événement...',
      submit: 'Envoyer la demande',
      cancel: 'Annuler',
      eventTypes: ['Événement d\'entreprise', 'Mariage', 'Fête privée', 'Conférence', 'Lancement de produit', 'Autre'],
    },
    alerts: {
      quoteSubmitted: 'Merci pour votre demande de devis ! Nous vous contacterons bientôt.',
    },
    footer: { quickLinks: 'Liens rapides', contact: 'Contact', followUs: 'Suivez-nous' },
    body: { style: 'classic' },
  },
};
