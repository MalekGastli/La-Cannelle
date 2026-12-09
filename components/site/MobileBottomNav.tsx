"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, ShoppingBag, MessageCircle } from "lucide-react";
import { L } from "@/lib/i18n/inline";
import type { Language } from "@/lib/hooks/useTranslation";

type MobileBottomNavProps = {
  language: Language;
  onOrderClick?: () => void;
};

const NAV_ITEMS = (language: Language) => [
  {
    href: "/home",
    label: L(language, "Start", "Home"),
    icon: Home,
    match: (p: string) => p === "/" || p === "/home",
  },
  {
    href: "/menus",
    label: L(language, "Menüs", "Menus"),
    icon: UtensilsCrossed,
    match: (p: string) => p === "/menus",
  },
  {
    href: "/order",
    label: L(language, "Bestellen", "Order"),
    icon: ShoppingBag,
    match: (p: string) => p === "/order",
    accent: true,
  },
  {
    href: "/contact",
    label: L(language, "Kontakt", "Contact"),
    icon: MessageCircle,
    match: (p: string) => p === "/contact",
  },
];

export default function MobileBottomNav({ language, onOrderClick }: MobileBottomNavProps) {
  const pathname = usePathname();
  const items = NAV_ITEMS(language);

  return (
    <nav
      className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#17120e]/95 backdrop-blur-xl md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="flex items-stretch">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;

          if (item.accent) {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (onOrderClick) {
                    e.preventDefault();
                    onOrderClick();
                  }
                }}
                className="mobile-bottom-nav-item mobile-bottom-nav-accent"
              >
                <span className="mobile-bottom-nav-accent-icon">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <span className="mobile-bottom-nav-label">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-bottom-nav-item ${active ? "mobile-bottom-nav-active" : ""}`}
            >
              <Icon size={20} strokeWidth={active ? 2.2 : 1.6} />
              <span className="mobile-bottom-nav-label">{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="mobile-bottom-nav-safe-area" />
    </nav>
  );
}
