/** Business terms shown in the order dialog and on /cgv. Keep this the single source of truth. */
export type TermsSection = { title: string; text: string };

export const TERMS: Record<'FR' | 'EN', TermsSection[]> = {
  FR: [
    {
      title: 'Réservation et paiement',
      text: 'Les commandes sont confirmées dès réception du paiement. Les prix comprennent les plats et prestations sélectionnés dans votre récapitulatif de commande.',
    },
    {
      title: 'Annulations',
      text: 'Les annulations effectuées au moins 48 heures avant l\'événement donnent droit à un remboursement intégral. Les annulations tardives peuvent entraîner des frais.',
    },
    {
      title: 'Livraison',
      text: 'Les créneaux de livraison sont confirmés après paiement et peuvent varier selon la disponibilité et la localisation.',
    },
    {
      title: 'Protection des données',
      text: 'Vos informations sont utilisées uniquement pour le traitement de votre commande et la communication relative à votre événement. Les détails figurent dans notre politique de confidentialité.',
    },
  ],
  EN: [
    {
      title: 'Booking and Payment',
      text: 'Orders are confirmed once payment is received. Prices include the selected items and services listed in your order summary.',
    },
    {
      title: 'Cancellations',
      text: 'Cancellations made at least 48 hours before the scheduled event are eligible for a full refund. Late cancellations may be subject to fees.',
    },
    {
      title: 'Delivery',
      text: 'Delivery windows are confirmed after payment and may vary based on scheduling availability and location.',
    },
    {
      title: 'Privacy',
      text: 'We only use your information to fulfil your order and communicate about your event. Details are in our privacy policy.',
    },
  ],
};
