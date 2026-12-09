"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "@/lib/hooks/useTranslation";
import MobileBottomNav from "./MobileBottomNav";

const HIDDEN_PATHS = ["/order", "/impressum", "/datenschutz", "/agb"];

export default function MobileBottomNavWrapper() {
  const pathname = usePathname();
  const router = useRouter();
  const { language } = useTranslation("common");

  if (HIDDEN_PATHS.some((p) => pathname.startsWith(p))) return null;

  return (
    <MobileBottomNav
      language={language}
      onOrderClick={() => router.push("/order")}
    />
  );
}
