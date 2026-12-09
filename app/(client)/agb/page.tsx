import type { Metadata } from "next";
import LegalShell from "@/components/legal/LegalShell";
import { TERMS } from "@/lib/legal/terms";
import { LEGAL } from "@/lib/config/legal";

export const metadata: Metadata = {
  title: "CGV | Éclat Traiteur",
  robots: { index: true, follow: true },
};

export default function AgbPage() {
  return (
    <LegalShell title="Conditions Générales de Vente">
      <p>
        Les présentes conditions s&apos;appliquent aux commandes passées auprès de {LEGAL.companyName}, {LEGAL.street}, {LEGAL.zip} {LEGAL.city}.
      </p>
      {TERMS.FR.map((section, index) => (
        <section key={section.title}>
          <h2>
            Article {index + 1} — {section.title}
          </h2>
          <p>{section.text}</p>
        </section>
      ))}
      <p>
        Pour toute question relative à ces conditions, contactez-nous à <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
      </p>
    </LegalShell>
  );
}
