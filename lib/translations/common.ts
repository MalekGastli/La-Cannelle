import type { BaseLanguage as Language } from '../hooks/useTranslation';

type CommonTranslations = Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      services: string;
      menus: string;
      contact: string;
      connect: string;
      order: string;
    };
    accessibility: {
      switchToFrench: string;
      switchToEnglish: string;
      englishFlagAlt: string;
      frenchFlagAlt: string;
    };
    footer: {
      quickLinks: string;
      contact: string;
      followUs: string;
      brandTitle: string;
      brandTagline: string;
      contactPhone: string;
      contactEmail: string;
      contactAddress: string;
      copyright: string;
      social: {
        instagram: string;
        tiktok: string;
      };
    };
    buttons: {
      next: string;
      back: string;
      confirm: string;
      backToHome: string;
    };
  }
>;

export const commonTranslations: CommonTranslations = {
  EN: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      menus: 'Menus',
      contact: 'Contact',
      connect: 'Connect',
      order: 'Order',
    },
    accessibility: {
      switchToFrench: 'Switch to French',
      switchToEnglish: 'Switch to English',
      englishFlagAlt: 'English flag',
      frenchFlagAlt: 'French flag',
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
      copyright: '© 2026 La Cannelle Catering GmbH. All rights reserved.',
      social: {
        instagram: 'Instagram',
        tiktok: 'TikTok',
      },
    },
    buttons: {
      next: 'Next',
      back: 'Back',
      confirm: 'Confirm',
      backToHome: 'Back to Home',
    },
  },
  FR: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Services',
      menus: 'Menus',
      contact: 'Contact',
      connect: 'Connexion',
      order: 'Commander',
    },
    accessibility: {
      switchToFrench: 'Passer au français',
      switchToEnglish: 'Passer à l\'anglais',
      englishFlagAlt: 'Drapeau anglais',
      frenchFlagAlt: 'Drapeau français',
    },
    footer: {
      quickLinks: 'Liens rapides',
      contact: 'Contact',
      followUs: 'Suivez-nous',
      brandTitle: 'La Cannelle',
      brandTagline: 'L\'éclat du goût, livré avec soin',
      contactPhone: '+49 345 1234567',
      contactEmail: 'info@la-cannelle.de',
      contactAddress: 'Halle (Saale), Deutschland',
      copyright: '© 2026 La Cannelle Catering GmbH. Tous droits réservés.',
      social: {
        instagram: 'Instagram',
        tiktok: 'TikTok',
      },
    },
    buttons: {
      next: 'Suivant',
      back: 'Retour',
      confirm: 'Confirmer',
      backToHome: 'Retour à l\'accueil',
    },
  },
};
