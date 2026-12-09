"use client";

import Link from "next/link";
import { L, P } from '@/lib/i18n/inline';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useTranslation } from "@/lib/hooks/useTranslation";

/**
 * Consent for content loaded from third parties (Google Maps, Instagram embeds, Cloudflare Turnstile).
 * Nothing external is requested until the visitor opts in; "only necessary" is as easy to choose as "allow".
 * The choice itself is stored in this browser's localStorage and is never sent to a server.
 */

const STORAGE_KEY = "eclat_consent_v1";

type ConsentState = {
  /** null until the visitor has decided */
  external: boolean | null;
  bannerOpen: boolean;
  allowExternal: () => void;
  rejectExternal: () => void;
  openSettings: () => void;
};

const ConsentContext = createContext<ConsentState>({
  external: null,
  bannerOpen: false,
  allowExternal: () => {},
  rejectExternal: () => {},
  openSettings: () => {},
});

export const useConsent = () => useContext(ConsentContext);

const readStored = (): boolean | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { external?: unknown };
    return typeof parsed.external === "boolean" ? parsed.external : null;
  } catch {
    return null;
  }
};

const writeStored = (external: boolean) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ external, at: new Date().toISOString() }));
  } catch {
    // storage unavailable: the choice then only lasts for this page view
  }
};

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [external, setExternal] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setExternal(readStored());
    setReady(true);
  }, []);

  const choose = useCallback((value: boolean) => {
    setExternal(value);
    writeStored(value);
    setSettingsOpen(false);
  }, []);

  const value = useMemo<ConsentState>(
    () => ({
      external,
      bannerOpen: ready && (external === null || settingsOpen),
      allowExternal: () => choose(true),
      rejectExternal: () => choose(false),
      openSettings: () => setSettingsOpen(true),
    }),
    [external, ready, settingsOpen, choose]
  );

  return (
    <ConsentContext.Provider value={value}>
      {children}
      <ConsentBanner />
    </ConsentContext.Provider>
  );
}

function ConsentBanner() {
  const { bannerOpen, external, allowExternal, rejectExternal } = useConsent();
  const { language } = useTranslation("home");
  if (!bannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-[90] max-w-xl rounded-sm border border-black/15 bg-white p-5 text-[#1a1410] shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:inset-x-auto sm:left-6 sm:bottom-6"
    >
      <h2 id="consent-title" className="font-display text-xl">
        {L(language, "Votre vie privée", "Your privacy")}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-black/75">
        {L(language, "Nous n'utilisons aucun cookie de suivi ou publicitaire. Certains contenus proviennent de tiers : la carte (Google Maps), les publications Instagram intégrées et la protection anti-spam du formulaire de commande (Cloudflare Turnstile). Ils ne se chargent qu'après votre accord ; des données telles que votre adresse IP sont alors transmises à ces fournisseurs. Vous pouvez modifier votre choix à tout moment dans le pied de page.", "We use no tracking or advertising cookies. Some content comes from third parties: the map (Google Maps), embedded Instagram posts and the spam protection on the order form (Cloudflare Turnstile). They load only if you agree, and data such as your IP address is then sent to those providers, partly to the USA. You can change your choice at any time in the footer.")}
      </p>
      <p className="mt-2 text-sm">
        <Link href="/datenschutz" className="underline underline-offset-4 hover:text-[#7a6a32]">
          {L(language, "Politique de confidentialité", "Privacy policy")}
        </Link>
        {" · "}
        <Link href="/impressum" className="underline underline-offset-4 hover:text-[#7a6a32]">
          {L(language, "Mentions légales", "Legal notice")}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={rejectExternal}
          className="rounded-sm border border-black/30 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-black/5"
        >
          {L(language, "Nécessaires uniquement", "Necessary only")}
        </button>
        <button
          type="button"
          onClick={allowExternal}
          className="rounded-sm border border-black/30 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-black/5"
        >
          {L(language, "Autoriser les contenus externes", "Allow external content")}
        </button>
      </div>
      {external !== null && (
        <p className="mt-3 text-xs text-black/55">
          {P(language, {
            FR: `Actuellement : contenus externes ${external ? "autorisés" : "non autorisés"}.`,
            EN: `Currently: external content ${external ? "allowed" : "not allowed"}.`,
            TR: `Şu anda: harici içerikler ${external ? "izinli" : "izinli değil"}.`,
          })}
        </p>
      )}
    </div>
  );
}

/** Shows a click-to-load placeholder until the visitor allows external content. */
export function ConsentGate({
  service,
  provider,
  children,
  className,
}: {
  service: string;
  provider: string;
  children: ReactNode;
  className?: string;
}) {
  const { external, allowExternal } = useConsent();
  const { language } = useTranslation("home");

  if (external) return <>{children}</>;

  return (
    <div className={`flex flex-col items-start justify-center gap-3 bg-[#e5dfd4] p-6 text-[#1a1410] ${className ?? ""}`}>
      <p className="font-display text-xl">
        {P(language, {
          FR: `${service} ne se charge qu'après votre accord`,
          EN: `${service} loads only after you agree`,
          TR: `${service} yalnızca onayınızdan sonra yüklenir`,
        })}
      </p>
      <p className="max-w-md text-sm leading-relaxed text-black/70">
        {P(language, {
          FR: `Son chargement transmet des données, comme votre adresse IP, de votre navigateur à ${provider}. Plus d'informations dans la `,
          EN: `Loading it sends data such as your IP address from your browser to ${provider}. More in the `,
          TR: `Yüklendiğinde tarayıcınız IP adresiniz gibi verileri ${provider} sağlayıcısına iletir. Daha fazlası için: `,
        })}
        <Link href="/datenschutz" className="underline underline-offset-4">
          {L(language, "politique de confidentialité", "privacy policy")}
        </Link>
        .
      </p>
      <button
        type="button"
        onClick={allowExternal}
        className="rounded-sm border border-black/40 px-4 py-2 text-sm font-semibold transition-colors hover:bg-black hover:text-white"
      >
        {L(language, "Autoriser et charger les contenus externes", "Allow external content and load")}
      </button>
    </div>
  );
}
