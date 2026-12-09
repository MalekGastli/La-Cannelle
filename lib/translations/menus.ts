import type { BaseLanguage as Language } from '../hooks/useTranslation';

type MenusTranslations = {
  menuShowcase: any;
  nav: { home: string; about: string; services: string; menus: string; contact: string; connect: string; order: string };
  hero: { title: string; subtitle: string };
  categories: Record<string, string>;
  menuHighlights: {
    title: string;
    subtitle: string;
    viewDetails: string;
    includes: string;
    noItems: string;
    priceLabel: string;
  };
  labels: {
    dishesAvailable: string;
    exclVat: string;
    minPeople: (count: number) => string;
    fromPerPerson: (price: string) => string;
    selectFood: string;
    loadingMenus: string;
    noMenusAvailable: string;
    menusLoadFailed: string;
  };
};

const base: Pick<MenusTranslations, 'nav' | 'hero'> = {
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    menus: 'Menus',
    contact: 'Contact',
    connect: 'Connect',
    order: 'Order Now',
  },
  hero: {
    title: 'Our Menus',
    subtitle: 'Carefully crafted culinary experiences for every occasion',
  },
};

export const menusTranslations: Record<Language, MenusTranslations> = {
  EN: {
    ...base,
    categories: {
      general: 'General',
      starters: 'Starters',
      mains: 'Mains',
      sides: 'Sides',
      desserts: 'Desserts',
      drinks: 'Drinks',
    },
    menuHighlights: {
      title: 'Menu Highlights',
      subtitle: 'Explore our signature menus and view the details',
      viewDetails: 'View details',
      includes: 'Includes',
      noItems: 'Menu details available upon request.',
      priceLabel: 'Starting at',
    },
    labels: {
      dishesAvailable: 'dishes available',
      exclVat: 'Excl. VAT',
      minPeople: (count) => `${count} guest minimum`,
      fromPerPerson: (price) => `From TND ${price}/person`,
      selectFood: 'View details',
      loadingMenus: 'Loading menus...',
      noMenusAvailable: 'No menus available right now.',
      menusLoadFailed: 'Unable to load menus right now.',
    },
    menuShowcase: undefined
  },
  FR: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Services',
      menus: 'Menus',
      contact: 'Contact',
      connect: 'Espace client',
      order: 'Commander',
    },
    hero: {
      title: 'Nos menus',
      subtitle: 'Des expériences culinaires soigneusement composées pour chaque occasion',
    },
    categories: {
      general: 'Général',
      starters: 'Entrées',
      mains: 'Plats',
      sides: 'Accompagnements',
      desserts: 'Desserts',
      drinks: 'Boissons',
    },
    menuHighlights: {
      title: 'Menus à la une',
      subtitle: 'Découvrez nos menus signatures et consultez les détails',
      viewDetails: 'Voir les détails',
      includes: 'Comprend',
      noItems: 'Détails du menu disponibles sur demande.',
      priceLabel: 'À partir de',
    },
    labels: {
      dishesAvailable: 'plats disponibles',
      exclVat: 'HT',
      minPeople: (count) => `${count} convives minimum`,
      fromPerPerson: (price) => `À partir de ${price} TND/personne`,
      selectFood: 'Voir les détails',
      loadingMenus: 'Chargement des menus...',
      noMenusAvailable: 'Aucun menu disponible pour le moment.',
      menusLoadFailed: 'Impossible de charger les menus pour le moment.',
    },
    menuShowcase: undefined
  },
};
