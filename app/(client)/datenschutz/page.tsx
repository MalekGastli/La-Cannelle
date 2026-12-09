import type { Metadata } from "next";
import LegalShell from "@/components/legal/LegalShell";
import Field from "@/components/legal/Missing";
import OpenConsentSettings from "@/components/legal/OpenConsentSettings";
import { LEGAL } from "@/lib/config/legal";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Éclat Traiteur",
  robots: { index: true, follow: true },
};

export default function DatenschutzPage() {
  return (
    <LegalShell title="Politique de confidentialité">
      <p>
        Dernière mise à jour : {new Date(LEGAL.lastUpdated).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
      </p>

      <h2>1. Responsable du traitement</h2>
      <p>
        {LEGAL.companyName} {LEGAL.legalForm && <>({LEGAL.legalForm})</>}, {LEGAL.street}, {LEGAL.zip} {LEGAL.city},{" "}
        {LEGAL.country}
        <br />
        Représentant légal : <Field value={LEGAL.owner} />
        <br />
        E-mail : <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> · Téléphone : {LEGAL.phone}
      </p>

      <h2>2. Aperçu</h2>
      <p>
        Nous ne traitons les données personnelles que dans la mesure nécessaire au fonctionnement de ce site,
        au traitement des demandes et commandes, ou sur la base de votre consentement. Nous n&apos;utilisons
        aucun cookie de suivi, d&apos;analyse ou publicitaire. Les polices sont servies depuis notre propre serveur.
      </p>

      <h2>3. Hébergement et journaux serveur</h2>
      {LEGAL.hostingName ? (
        <>
          <p>
            Le site et son API sont hébergés chez {LEGAL.hostingName}
            {LEGAL.hostingAddress ? `, ${LEGAL.hostingAddress}` : ""}
            {LEGAL.hostingLocation ? ` (${LEGAL.hostingLocation})` : ""}. Lors de la consultation des pages,
            des données techniques sont enregistrées dans les journaux serveur (adresse IP, date et heure, URL consultée,
            volume de données, type de navigateur). Ces données sont nécessaires au fonctionnement sûr et stable du site.
          </p>
          <p>
            Les données de commande, de demande et les images téléchargées sont stockées sur le même serveur.
          </p>
        </>
      ) : (
        <>
          <p>
            Le site et son API sont hébergés par Netlify, Inc. Lors de la consultation, des données techniques sont
            enregistrées dans les journaux serveur (adresse IP, date et heure, URL, volume de données, navigateur).
          </p>
          <p>
            Les données de commande sont stockées dans une base de données chez un hébergeur ; les images téléchargées
            sont stockées sur le même service. Fournisseur et localisation : <Field value={null} />
          </p>
        </>
      )}

      <h2>4. Formulaire de contact et demandes</h2>
      <p>
        Lorsque vous nous écrivez via le formulaire de contact, nous traitons votre nom, votre adresse e-mail,
        éventuellement votre numéro de téléphone, le type d&apos;événement, la date, le nombre d&apos;invités et votre message
        afin de répondre à votre demande. Le message est transmis par e-mail via{" "}
        {LEGAL.emailProvider ? LEGAL.emailProvider : <Field value={null} />}. Nous supprimons les données dès que la
        demande est traitée, sauf obligation légale de conservation.
      </p>

      <h2>5. Commandes</h2>
      <p>
        Lors d&apos;une commande, nous traitons les coordonnées, les informations sur l&apos;événement et la livraison,
        le contenu de la commande et le statut du paiement pour exécuter le contrat. Les obligations légales de
        conservation nous imposent de conserver les pièces comptables pendant la durée légale applicable.
        Aucune décision automatisée n&apos;est effectuée.
      </p>

      <h2>6. Stockage dans votre navigateur</h2>
      <p>Nous stockons les éléments suivants localement dans votre navigateur :</p>
      <ul>
        <li>
          <code>eclat_language</code> : votre langue choisie (français/anglais).
        </li>
        <li>
          <code>eclat_consent_v1</code> : votre choix concernant les contenus externes (voir section 7).
        </li>
        <li>
          Uniquement pour l&apos;espace d&apos;administration : un cookie de session (<code>admin_token</code>).
          Les visiteurs du site public ne le reçoivent pas.
        </li>
      </ul>

      <h2>7. Contenus externes (uniquement avec votre consentement)</h2>
      <p>
        Les services suivants ne sont chargés qu&apos;après votre accord via la bannière de consentement ou le
        bouton de chargement. Votre adresse IP est alors transmise au fournisseur.
      </p>
      <ul>
        <li>
          <strong>Google Maps</strong> (carte sur la page contact) : Google Ireland Limited / Google LLC.{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Politique de confidentialité
          </a>
        </li>
        <li>
          <strong>Publications Instagram</strong> (publications intégrées, si configurées) : Meta Platforms Ireland
          Limited / Meta Platforms, Inc.{" "}
          <a href="https://privacycenter.instagram.com/policy" target="_blank" rel="noopener noreferrer">
            Politique de confidentialité
          </a>
        </li>
        <li>
          <strong>Cloudflare Turnstile</strong> (protection anti-spam du formulaire de commande) : Cloudflare, Inc.
          Des caractéristiques techniques de votre navigateur sont analysées pour distinguer les humains des robots.{" "}
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">
            Politique de confidentialité
          </a>
        </li>
      </ul>
      <p>
        Vous pouvez modifier votre consentement à tout moment : <OpenConsentSettings />
      </p>

      <h2>8. Services liés</h2>
      <p>
        Les liens vers Instagram et TikTok sont de simples renvois. Les données ne sont transmises à ces fournisseurs
        que lorsque vous cliquez sur le lien ; leurs conditions de confidentialité s&apos;appliquent alors.
      </p>

      <h2>9. Vos droits</h2>
      <p>Vous disposez des droits suivants concernant vos données personnelles :</p>
      <ul>
        <li>Accès, rectification, suppression, limitation du traitement</li>
        <li>Portabilité des données</li>
        <li>Opposition au traitement fondé sur des intérêts légitimes</li>
        <li>Retrait de votre consentement à tout moment</li>
      </ul>
      <p>
        Veuillez nous contacter à <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. Vous pouvez également
        déposer une plainte auprès de l&apos;Instance Nationale de Protection des Données Personnelles (INPDP), Tunis.
      </p>

      <h2>10. Modifications</h2>
      <p>
        Nous adaptons cette politique lorsque nos services ou la législation évoluent. La version publiée ici fait foi.
      </p>
    </LegalShell>
  );
}
