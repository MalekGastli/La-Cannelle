import type { BaseLanguage as Language } from '../hooks/useTranslation';

type OrderTranslations = {
  nav: { connect: string };
  buttons: { back: string; next: string; confirm: string; backToHome: string };
  eventType: {
    title: string;
    subtitle: string;
    options: {
      business: { title: string; subtitle: string };
      private: { title: string; subtitle: string };
    };
  };
  serviceType: {
    title: string;
    subtitle: string;
    options: {
      business: { key: string; title: string; description: string; image: string }[];
      private: { key: string; title: string; description: string; image: string }[];
    };
  };
  eventInfo: {
    title: string;
    subtitle: string;
    date: string;
    time: string;
    guests: string;
    minGuests: string;
    location: string;
    dateConstraint: string;
    dateConstraintLarge: string;
  };
  menuSelection: { title: string; subtitle: string };
  menuMinPeoplePrompt: {
    title: string;
    description: (menuMinGuests: number, selectedGuests: number) => string;
    useMenuMin: (menuMinGuests: number) => string;
    keepSelected: (selectedGuests: number) => string;
    cancel: string;
  };
  productSelection: {
    orderSummary: string;
    starters: string;
    mains: string;
    sides: string;
    desserts: string;
    drinks: string;
    subtitles: {
      starters: string;
      mains: string;
      sides: string;
      desserts: string;
      drinks: string;
    };
  };
  accessories: {
    title: string;
    subtitle: string;
    include: string;
    deliveryDate: string;
    postalCode: string;
    continueWithout: string;
    orderOverview: string;
    items: {
      id: string;
      name: string;
      description: string;
      details?: string;
      price: number;
      unit: string;
    }[];
  };
  delivery: {
    title: string;
    subtitle: string;
    contact: { first: string; last: string; email: string; phone: string; company: string };
    requests: string;
  };
  payment: {
    title: string;
    subtitle: string;
    method: string;
    cardNumber: string;
    expiry: string;
    cvc: string;
    name: string;
    terms: string;
    payCta: string;
  };
};

const en: OrderTranslations = {
  nav: { connect: 'Connect' },
  buttons: { back: 'Back', next: 'Next', confirm: 'Confirm', backToHome: 'Back to Home' },
  eventType: {
    title: 'Select your occasion',
    subtitle: "Tell us what you're planning",
    options: {
      business: { title: 'Business', subtitle: 'Corporate, meetings, launches' },
      private: { title: 'Private', subtitle: 'Weddings, parties, family events' },
    },
  },
  serviceType: {
    title: 'Choose a service',
    subtitle: 'Pick the format that fits your event',
    options: {
      business: [
        { key: 'buffet', title: 'Buffet', description: 'Flexible self-serve format.', image: '/images/mediterranean-buffet.jpg' },
        { key: 'plated', title: 'Plated', description: 'Restaurant-style service.', image: '/images/beef-wellington.jpg' },
        { key: 'fingerfood', title: 'Finger Food', description: 'Light bites for networking.', image: '/images/truffle-arancini.jpg' },
      ],
      private: [
        { key: 'family', title: 'Family Style', description: 'Shared dishes for lively tables.', image: '/images/community-feast.jpg' },
        { key: 'cocktail', title: 'Cocktail', description: 'Elegant canapes and drinks.', image: '/images/chocolate-sphere.jpg' },
        { key: 'bbq', title: 'BBQ', description: 'Outdoor and casual experiences.', image: '/images/lamb.jpg' },
      ],
    },
  },
  eventInfo: {
    title: 'Event details',
    subtitle: 'When and where is your event?',
    date: 'Event Date',
    time: 'Event Time',
    guests: 'Number of Guests',
    minGuests: 'Minimum 10 guests',
    location: 'Postal Code / Location',
    dateConstraint: 'Earliest selectable date is {date} (48h lead time).',
    dateConstraintLarge: 'Earliest selectable date is {date} (72h lead time for groups of 100 or more guests).',
  },
  menuSelection: { title: 'Menu selection', subtitle: 'Pick a curated menu' },
  menuMinPeoplePrompt: {
    title: 'Guest count for this menu',
    description: (menuMinGuests, selectedGuests) =>
      `This menu recommends at least ${menuMinGuests} guests. Do you want to update your guest count to ${menuMinGuests} or keep your selected ${selectedGuests}?`,
    useMenuMin: (menuMinGuests) => `Use ${menuMinGuests} guests (menu minimum)`,
    keepSelected: (selectedGuests) => `Keep ${selectedGuests} guests`,
    cancel: 'Cancel',
  },
  productSelection: {
    orderSummary: 'Order summary',
    starters: 'Starters',
    mains: 'Mains',
    sides: 'Sides',
    desserts: 'Desserts',
    drinks: 'Drinks',
    subtitles: {
      starters: 'Begin with light starters.',
      mains: 'Choose the main dishes.',
      sides: 'Pick sides to complement the menu.',
      desserts: 'Sweet finishes for your guests.',
      drinks: 'Add beverages for everyone.',
    },
  },
  accessories: {
    title: 'Accessories & extras',
    subtitle: 'Add rentals and extras',
    include: 'Include accessories',
    deliveryDate: 'Delivery Date',
    postalCode: 'Postal Code',
    continueWithout: 'Continue without accessories',
    orderOverview: 'Delivery details',
    items: [
      { id: 'premium-dinnerware', name: 'Premium Dinnerware', description: 'Ceramic plate, cutlery, and linen napkin per guest.', details: 'Collected after the event.', price: 10, unit: '/ guest' },
      { id: 'eco-disposables', name: 'Eco Disposables Set', description: 'Compostable plate, fork, knife and napkin per guest.', details: 'Great for outdoor events.', price: 5, unit: '/ guest' },
      { id: 'glassware', name: 'Glassware Set', description: 'Water and wine glasses per guest.', details: 'Includes washing and pickup.', price: 6, unit: '/ guest' },
      { id: 'table-linens', name: 'Table Linens', description: 'Clean white table linen per seat.', details: 'Pressed and delivered.', price: 4, unit: '/ guest' },
      { id: 'serving-utensils', name: 'Serving Utensils', description: 'Serving spoons and tongs for buffets.', details: 'Included with menu.', price: 0, unit: '' },
    ],
  },
  delivery: {
    title: 'Delivery details',
    subtitle: 'How can we reach you?',
    contact: { first: 'First Name', last: 'Last Name', email: 'Email', phone: 'Phone', company: 'Company (optional)' },
    requests: 'Special requests',
  },
  payment: {
    title: 'Payment details',
    subtitle: 'Secure payment with SSL',
    method: 'Select payment method',
    cardNumber: 'Card number',
    expiry: 'Expiry date',
    cvc: 'CVC',
    name: 'Name on card',
    terms: 'I agree to the Terms & Conditions and Privacy Policy.',
    payCta: 'Pay securely',
  },
};

const fr: OrderTranslations = {
  nav: { connect: 'Connexion' },
  buttons: { back: 'Retour', next: 'Suivant', confirm: 'Confirmer', backToHome: 'Retour à l\'accueil' },
  eventType: {
    title: 'Choisissez votre occasion',
    subtitle: 'Dites-nous ce que vous préparez',
    options: {
      business: { title: 'Professionnel', subtitle: 'Corporate, réunions, lancements' },
      private: { title: 'Privé', subtitle: 'Mariages, fêtes, événements familiaux' },
    },
  },
  serviceType: {
    title: 'Choisissez un service',
    subtitle: 'Sélectionnez le format adapté à votre événement',
    options: {
      business: [
        { key: 'buffet', title: 'Buffet', description: 'Format libre-service flexible.', image: '/images/mediterranean-buffet.jpg' },
        { key: 'plated', title: 'Service à l\'assiette', description: 'Service style restaurant.', image: '/images/beef-wellington.jpg' },
        { key: 'fingerfood', title: 'Finger Food', description: 'Bouchées légères pour le networking.', image: '/images/truffle-arancini.jpg' },
      ],
      private: [
        { key: 'family', title: 'À partager', description: 'Plats partagés pour des tables animées.', image: '/images/community-feast.jpg' },
        { key: 'cocktail', title: 'Cocktail', description: 'Canapés élégants et boissons.', image: '/images/chocolate-sphere.jpg' },
        { key: 'bbq', title: 'Barbecue', description: 'Expériences en plein air et décontractées.', image: '/images/lamb.jpg' },
      ],
    },
  },
  eventInfo: {
    title: 'Détails de l\'événement',
    subtitle: 'Quand et où a lieu votre événement ?',
    date: 'Date de l\'événement',
    time: 'Heure',
    guests: 'Nombre d\'invités',
    minGuests: 'Minimum 10 invités',
    location: 'Code postal / Lieu',
    dateConstraint: 'La première date disponible est le {date} (délai de 48h).',
    dateConstraintLarge: 'La première date disponible est le {date} (délai de 72h pour les groupes de 100 invités ou plus).',
  },
  menuSelection: { title: 'Sélection du menu', subtitle: 'Choisissez un menu composé' },
  menuMinPeoplePrompt: {
    title: 'Nombre d\'invités pour ce menu',
    description: (menuMinGuests, selectedGuests) =>
      `Ce menu recommande au moins ${menuMinGuests} invités. Souhaitez-vous mettre à jour votre nombre d'invités à ${menuMinGuests} ou conserver votre sélection de ${selectedGuests} ?`,
    useMenuMin: (menuMinGuests) => `Passer à ${menuMinGuests} invités (minimum du menu)`,
    keepSelected: (selectedGuests) => `Garder ${selectedGuests} invités`,
    cancel: 'Annuler',
  },
  productSelection: {
    orderSummary: 'Récapitulatif de commande',
    starters: 'Entrées',
    mains: 'Plats principaux',
    sides: 'Accompagnements',
    desserts: 'Desserts',
    drinks: 'Boissons',
    subtitles: {
      starters: 'Commencez par des entrées légères.',
      mains: 'Choisissez les plats principaux.',
      sides: 'Ajoutez des accompagnements.',
      desserts: 'Une touche sucrée pour vos invités.',
      drinks: 'Ajoutez des boissons pour tous.',
    },
  },
  accessories: {
    title: 'Accessoires et extras',
    subtitle: 'Ajoutez des locations et extras',
    include: 'Inclure les accessoires',
    deliveryDate: 'Date de livraison',
    postalCode: 'Code postal',
    continueWithout: 'Continuer sans accessoires',
    orderOverview: 'Détails de livraison',
    items: [
      { id: 'premium-dinnerware', name: 'Vaisselle premium', description: 'Assiette en céramique, couverts et serviette en lin par convive.', details: 'Récupérée après l\'événement.', price: 10, unit: '/ convive' },
      { id: 'eco-disposables', name: 'Kit éco-jetable', description: 'Assiette compostable, fourchette, couteau et serviette par convive.', details: 'Idéal pour les événements en plein air.', price: 5, unit: '/ convive' },
      { id: 'glassware', name: 'Verrerie', description: 'Verres à eau et à vin par convive.', details: 'Nettoyage et récupération inclus.', price: 6, unit: '/ convive' },
      { id: 'table-linens', name: 'Linge de table', description: 'Nappe blanche propre par place.', details: 'Repassée et livrée.', price: 4, unit: '/ convive' },
      { id: 'serving-utensils', name: 'Ustensiles de service', description: 'Cuillères et pinces de service pour buffets.', details: 'Inclus avec le menu.', price: 0, unit: '' },
    ],
  },
  delivery: {
    title: 'Détails de livraison',
    subtitle: 'Comment vous joindre ?',
    contact: { first: 'Prénom', last: 'Nom', email: 'E-mail', phone: 'Téléphone', company: 'Entreprise (facultatif)' },
    requests: 'Demandes spéciales',
  },
  payment: {
    title: 'Détails de paiement',
    subtitle: 'Paiement sécurisé par SSL',
    method: 'Sélectionner le mode de paiement',
    cardNumber: 'Numéro de carte',
    expiry: 'Date d\'expiration',
    cvc: 'CVC',
    name: 'Nom sur la carte',
    terms: 'J\'accepte les CGV et la politique de confidentialité.',
    payCta: 'Payer en sécurité',
  },
};

export const orderTranslations: Record<Language, OrderTranslations> = {
  EN: en,
  FR: fr,
};
