import type { BaseLanguage as Language } from '../hooks/useTranslation';

type AdminTranslations = {
  nav: {
    dashboard: string;
    orders: string;
    menu: string;
    customers: string;
    reports: string;
    system: string;
  };
  auth: {
    title: string;
    subtitle: string;
    loginLabel: string;
    passwordLabel: string;
    submit: string;
    signingIn: string;
    invalidCredentials: string;
  };
  labels: {
    viewAllOrders: string;
  };
};

export const adminTranslations: Record<Language, AdminTranslations> = {
  EN: {
    nav: {
      dashboard: 'Dashboard',
      orders: 'Orders',
      menu: 'Menu Management',
      customers: 'Customers',
      reports: 'Reports',
      system: 'System Control',
    },
    auth: {
      title: 'Admin Login',
      subtitle: 'Sign in to access the admin area.',
      loginLabel: 'Email',
      passwordLabel: 'Password',
      submit: 'Login',
      signingIn: 'Signing in...',
      invalidCredentials: 'Invalid credentials',
    },
    labels: {
      viewAllOrders: 'View All Orders',
    },
  },
  FR: {
    nav: {
      dashboard: 'Tableau de bord',
      orders: 'Commandes',
      menu: 'Gestion du menu',
      customers: 'Clients',
      reports: 'Rapports',
      system: 'Contrôle système',
    },
    auth: {
      title: 'Connexion admin',
      subtitle: 'Connectez-vous pour accéder à l\'espace d\'administration.',
      loginLabel: 'E-mail',
      passwordLabel: 'Mot de passe',
      submit: 'Se connecter',
      signingIn: 'Connexion en cours...',
      invalidCredentials: 'Identifiants invalides',
    },
    labels: {
      viewAllOrders: 'Voir toutes les commandes',
    },
  },
};
