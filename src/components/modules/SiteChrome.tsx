"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { Nav } from "@/components/modules/Nav";
import type { LinkItem, ProductContent } from "@/types/site-content";

/**
 * The site's header, main landmark and footer. The embedded Sanity Studio
 * (/studio-cms) is a full-screen application with its own interface, so it
 * renders without any of them. The footer arrives as a prop because it is a
 * server component.
 */
interface SiteChromeProps {
  children: ReactNode;
  footer: ReactNode;
  nav: LinkItem[];
  ctaLabel: string;
  product: ProductContent;
}

export function SiteChrome({ children, footer, nav, ctaLabel, product }: SiteChromeProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/studio-cms")) return <>{children}</>;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[var(--z-menu)] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <Nav nav={nav} ctaLabel={ctaLabel} product={product} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      {footer}
      <CookieConsent />
    </>
  );
}
