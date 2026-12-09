/**
 * Provider details for the legal notice (Mentions légales) and privacy policy.
 *
 * Only facts that are already public on the site are filled in. Everything else is read from
 * NEXT_PUBLIC_LEGAL_* environment variables and shows as a visible "[à compléter]" until set,
 * so no legal information is ever invented.
 */
const env = (value: string | undefined) => (value && value.trim() ? value.trim() : null);

export const LEGAL = {
  companyName: env(process.env.NEXT_PUBLIC_LEGAL_COMPANY_NAME) ?? 'Éclat Traiteur SARL',
  legalForm: env(process.env.NEXT_PUBLIC_LEGAL_FORM) ?? 'SARL',
  owner: env(process.env.NEXT_PUBLIC_LEGAL_OWNER) ?? 'Malek Gastli',
  street: 'Tunis',
  zip: '',
  city: 'Tunis',
  country: 'Tunisie',
  email: env(process.env.NEXT_PUBLIC_LEGAL_EMAIL) ?? 'contact@eclat-traiteur.com',
  phone: env(process.env.NEXT_PUBLIC_LEGAL_PHONE) ?? '+216 98 653 910',
  registerCourt: env(process.env.NEXT_PUBLIC_LEGAL_REGISTER_COURT),
  registerNumber: env(process.env.NEXT_PUBLIC_LEGAL_REGISTER_NUMBER),
  vatId: env(process.env.NEXT_PUBLIC_LEGAL_VAT_ID),
  emailProvider: env(process.env.NEXT_PUBLIC_LEGAL_EMAIL_PROVIDER),
  hostingName: env(process.env.NEXT_PUBLIC_LEGAL_HOSTING_NAME),
  hostingAddress: env(process.env.NEXT_PUBLIC_LEGAL_HOSTING_ADDRESS),
  hostingLocation: env(process.env.NEXT_PUBLIC_LEGAL_HOSTING_LOCATION),
  disputeResolutionWilling: process.env.NEXT_PUBLIC_LEGAL_ARBITRATION === 'yes',
  lastUpdated: '2026-12-01',
} as const;

export const MISSING = '[à compléter]';
export const orMissing = (value: string | null) => value ?? MISSING;
