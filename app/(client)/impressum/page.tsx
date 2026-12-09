import type { Metadata } from "next";
import LegalShell from "@/components/legal/LegalShell";
import Field from "@/components/legal/Missing";
import { LEGAL } from "@/lib/config/legal";
import { IMAGE_CREDITS } from "@/lib/legal/imageCredits";

export const metadata: Metadata = {
  title: "Mentions légales | Éclat Traiteur",
  robots: { index: true, follow: true },
};

export default function ImpressumPage() {
  return (
    <LegalShell title="Mentions légales">
      <h2>Identification de l&apos;éditeur</h2>
      <p>
        {LEGAL.companyName} {LEGAL.legalForm && <>({LEGAL.legalForm})</>}
        <br />
        {LEGAL.street}
        <br />
        {LEGAL.zip} {LEGAL.city}
        <br />
        {LEGAL.country}
      </p>

      <h3>Représentant légal</h3>
      <p>
        <Field value={LEGAL.owner} />
      </p>

      <h3>Contact</h3>
      <p>
        Téléphone : <a href={`tel:${LEGAL.phone.replace(/[^\d+]/g, "")}`}>{LEGAL.phone}</a>
        <br />
        E-mail : <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
      </p>

      <h3>Registre du commerce</h3>
      <p>
        Tribunal : <Field value={LEGAL.registerCourt} />
        <br />
        Numéro d&apos;immatriculation : <Field value={LEGAL.registerNumber} />
      </p>

      <h3>Identifiant fiscal</h3>
      <p>
        Matricule fiscal : <Field value={LEGAL.vatId} />
      </p>

      <h3>Responsable du contenu</h3>
      <p>
        <Field value={LEGAL.owner} />, {LEGAL.street}, {LEGAL.zip} {LEGAL.city}
      </p>

      <h2>Responsabilité du contenu</h2>
      <p>
        En tant que prestataire de services, nous sommes responsables de nos propres contenus sur ces pages conformément
        à la législation en vigueur. Nous ne sommes toutefois pas tenus de surveiller les informations transmises ou
        stockées par des tiers. En cas de connaissance d&apos;une violation, nous supprimerons ces contenus immédiatement.
      </p>

      <h2>Responsabilité des liens</h2>
      <p>
        Notre site contient des liens vers des sites tiers (par ex. Instagram, TikTok) dont nous ne contrôlons pas le
        contenu. Le fournisseur respectif en est seul responsable. Aucune violation n&apos;était identifiable au moment
        de la mise en lien.
      </p>

      <h2>Droit d&apos;auteur</h2>
      <p>
        Les contenus et œuvres créés sur ces pages sont protégés par le droit d&apos;auteur tunisien. Toute reproduction,
        modification ou diffusion nécessite l&apos;accord écrit du titulaire des droits.
      </p>

      <h2>Crédits photographiques</h2>
      <p>
        Les photographies de ce site proviennent de{" "}
        <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">
          Pexels
        </a>{" "}
        et sont utilisées sous licence Pexels (utilisation gratuite, y compris commerciale).
      </p>
      <ul>
        {Array.from(new Map(IMAGE_CREDITS.map((credit) => [credit.photographer, credit])).values()).map((credit) => (
          <li key={credit.photographer}>
            <a href={`https://www.pexels.com/photo/${credit.id}/`} target="_blank" rel="noopener noreferrer">
              {credit.photographer}
            </a>
          </li>
        ))}
      </ul>
    </LegalShell>
  );
}
