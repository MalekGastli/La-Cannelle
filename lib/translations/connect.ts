import type { BaseLanguage as Language } from '../hooks/useTranslation';

type ConnectTranslations = {
  nav: { services: string; menus: string; contact: string; connect: string; order: string };
  hero: { title: string; subtitle: string };
  tabs: Record<string, string>;
  profile: {
    personal: {
      title: string;
      subtitle: string;
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      company: string;
      position: string;
    };
    preferences: {
      title: string;
      newsletter: string;
      sms: string;
      reminders: string;
      dietary: string;
      allergies: string;
    };
    save: string;
    edit: string;
  };
  orders: {
    title: string;
    status: { pending: string; confirmed: string; completed: string };
    viewDetails: string;
  };
  favorites: { title: string };
  payments: { title: string; default: string; setDefault: string; remove: string; addCard: string };
  settings: {
    title: string;
    security: string;
    notifications: string;
    privacy: string;
    language: string;
    delete: string;
  };
};

const en: ConnectTranslations = {
  nav: { services: 'Services', menus: 'Menus', contact: 'Contact', connect: 'Connect', order: 'Order' },
  hero: { title: 'Welcome back', subtitle: 'Manage your preferences, orders, and payment methods' },
  tabs: {
    profile: 'Profile',
    orders: 'Orders',
    favorites: 'Favorites',
    payments: 'Payments',
    settings: 'Settings',
  },
  profile: {
    personal: {
      title: 'Personal Information',
      subtitle: 'Keep your details up to date',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone',
      company: 'Company',
      position: 'Position',
    },
    preferences: {
      title: 'Preferences',
      newsletter: 'Subscribe to newsletter',
      sms: 'Receive SMS notifications',
      reminders: 'Event reminders',
      dietary: 'Dietary preferences',
      allergies: 'Allergies',
    },
    save: 'Save changes',
    edit: 'Edit profile',
  },
  orders: {
    title: 'Recent Orders',
    status: { pending: 'Pending', confirmed: 'Confirmed', completed: 'Completed' },
    viewDetails: 'View details',
  },
  favorites: { title: 'Favorites' },
  payments: {
    title: 'Payment Methods',
    default: 'Default',
    setDefault: 'Set as default',
    remove: 'Remove',
    addCard: 'Add New Card',
  },
  settings: {
    title: 'Settings',
    security: 'Security',
    notifications: 'Notifications',
    privacy: 'Privacy',
    language: 'Language',
    delete: 'Delete account',
  },
};

const fr: ConnectTranslations = {
  nav: {
    services: 'Services',
    menus: 'Menus',
    contact: 'Contact',
    connect: 'Espace client',
    order: 'Commander',
  },
  hero: {
    title: 'Bon retour',
    subtitle: 'Gérez vos préférences, commandes et moyens de paiement',
  },
  tabs: {
    profile: 'Profil',
    orders: 'Commandes',
    favorites: 'Favoris',
    payments: 'Paiements',
    settings: 'Paramètres',
  },
  profile: {
    personal: {
      title: 'Informations personnelles',
      subtitle: 'Gardez vos informations à jour',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone',
      company: 'Entreprise',
      position: 'Fonction',
    },
    preferences: {
      title: 'Préférences',
      newsletter: 'S\'abonner à la newsletter',
      sms: 'Recevoir des notifications par SMS',
      reminders: 'Rappels d\'événements',
      dietary: 'Préférences alimentaires',
      allergies: 'Allergies',
    },
    save: 'Enregistrer les modifications',
    edit: 'Modifier le profil',
  },
  orders: {
    title: 'Commandes récentes',
    status: { pending: 'En attente', confirmed: 'Confirmée', completed: 'Terminée' },
    viewDetails: 'Voir les détails',
  },
  favorites: { title: 'Favoris' },
  payments: {
    title: 'Moyens de paiement',
    default: 'Par défaut',
    setDefault: 'Définir par défaut',
    remove: 'Supprimer',
    addCard: 'Ajouter une carte',
  },
  settings: {
    title: 'Paramètres',
    security: 'Sécurité',
    notifications: 'Notifications',
    privacy: 'Confidentialité',
    language: 'Langue',
    delete: 'Supprimer le compte',
  },
};

export const connectTranslations: Record<Language, ConnectTranslations> = {
  EN: en,
  FR: fr,
};
