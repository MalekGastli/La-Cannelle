import type { BaseLanguage as Language } from '../hooks/useTranslation';

const base = {
  nav: {
    about: 'About',
    services: 'Services',
    menus: 'Menus',
    contact: 'Contact',
    connect: 'Connect',
    order: 'Order Now'
  },
  hero: {
    title: 'Get in Touch',
    subtitle: "Let's create something extraordinary together"
  },
  quickOrder: {
    title: 'Quick Order',
    subtitle: 'Need immediate assistance? Place a quick order',
    button: 'Quick Order Now',
  },
  social: {
    title: 'Follow Us',
    instagram: 'Instagram',
    tiktok: 'TikTok',
  },
  location: {
    title: 'Our Location',
    loading: 'Loading Google Maps...',
    openMap: 'Open in Google Maps',
  },
  contactForm: {
    title: 'Send Us a Message',
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    eventType: 'Event Type',
    eventTypePlaceholder: 'Select Event Type',
    eventDate: 'Event Date',
    invalidEventDate: 'Please choose today or a future date.',
    guests: 'Number of Guests',
    message: 'Your Message',
    eventTypes: ['Corporate Event', 'Wedding', 'Private Party', 'Conference', 'Product Launch', 'Other'],
    button: 'Send Message',
    submit: 'Send Message',
  },
  contactInfo: {
    title: 'Contact Information',
    phone: '+49 345 1234567',
    mobile: '+49 345 1234567',
    email: 'info@la-cannelle.de',
    address: 'Halle (Saale), Deutschland',
    hours: {
      title: 'Business Hours',
      weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
      saturday: 'Saturday: 9:00 AM - 6:00 PM',
      sunday: 'Sunday: Closed',
    },
  },
  success: {
    message: 'Thank you for reaching out! We will get back to you soon.'
  },
  alerts: {
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid phone number.',
    failedToSend: 'Failed to send. Please try again.',
  },
  placeholders: {
    name: 'Ahmed Ben Ali',
    email: 'ahmed@example.com',
    phone: '+216 50 123 456',
    guests: '50',
    message: 'Tell us about your event and any special requirements...',
  }
};

export const contactTranslations: Record<Language, typeof base> = {
  EN: base,
  FR: {
    ...base,
    nav: {
      about: 'À propos',
      services: 'Services',
      menus: 'Menus',
      contact: 'Contact',
      connect: 'Espace client',
      order: 'Commander',
    },
    hero: {
      title: 'Contactez-nous',
      subtitle: 'Créons ensemble quelque chose d\'extraordinaire'
    },
    quickOrder: {
      title: 'Commande rapide',
      subtitle: 'Besoin d\'aide immédiate ? Passez une commande rapide',
      button: 'Commander maintenant',
    },
    social: {
      title: 'Suivez-nous',
      instagram: 'Instagram',
      tiktok: 'TikTok',
    },
    location: {
      title: 'Notre emplacement',
      loading: 'Chargement de Google Maps...',
      openMap: 'Ouvrir dans Google Maps',
    },
    contactForm: {
      ...base.contactForm,
      title: 'Envoyez-nous un message',
      name: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Numéro de téléphone',
      eventType: 'Type d\'événement',
      eventTypePlaceholder: 'Sélectionnez le type d\'événement',
      eventDate: 'Date de l\'événement',
      invalidEventDate: 'Veuillez choisir aujourd\'hui ou une date future.',
      guests: 'Nombre d\'invités',
      message: 'Votre message',
      eventTypes: ['Événement d\'entreprise', 'Mariage', 'Fête privée', 'Conférence', 'Lancement de produit', 'Autre'],
      button: 'Envoyer le message',
      submit: 'Envoyer le message',
    },
    contactInfo: {
      ...base.contactInfo,
      title: 'Coordonnées',
      phone: '+49 345 1234567',
      mobile: '+49 345 1234567',
      email: 'info@la-cannelle.de',
      address: 'Halle (Saale), Deutschland',
      hours: {
        title: 'Horaires d\'ouverture',
        weekdays: 'Lundi - Vendredi : 9h00 - 18h00',
        saturday: 'Samedi : 9h00 - 18h00',
        sunday: 'Dimanche : Fermé',
      },
    },
    success: {
      message: 'Merci pour votre message ! Nous vous répondrons bientôt.'
    },
    alerts: {
      invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
      invalidPhone: 'Veuillez saisir un numéro de téléphone valide.',
      failedToSend: 'Échec de l\'envoi. Veuillez réessayer.',
    },
    placeholders: {
      name: 'Ahmed Ben Ali',
      email: 'ahmed@example.com',
      phone: '+216 50 123 456',
      guests: '50',
      message: 'Parlez-nous de votre événement et de vos besoins particuliers...',
    }
  },
};
