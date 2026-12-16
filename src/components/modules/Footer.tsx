import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Logo } from "@/components/modules/Logo";
import { CookiePreferencesButton } from "@/components/consent/CookiePreferencesButton";
import type { LinkItem } from "@/types/site-content";

const linkClass =
  "tap text-[length:var(--font-size-body)] text-[color:var(--color-footer-link)] transition-colors md:text-[length:var(--font-size-foot-link)] duration-[var(--duration-fast)] hover:text-white";

interface FooterProps {
  tagline: string;
  nav: LinkItem[];
  services: LinkItem[];
  links: LinkItem[];
  pagesHeading: string;
  servicesHeading: string;
  copyright: string;
  legalHeading: string;
  legalLinks: LinkItem[];
  cookieLabel: string;
}

export function Footer({ tagline, nav, services, links, pagesHeading, servicesHeading, copyright, legalHeading, legalLinks, cookieLabel }: FooterProps) {
  const footerNav: LinkItem[] = [...nav, { label: "Contact", href: "/contact" }];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-footer-bg)] border-t border-[var(--color-line)]">
      <Container width="chrome" className="grid gap-12 pb-12 pt-12 md:grid-cols-12 md:pb-16 md:pt-24">
        <div className="md:col-span-5">
          <Logo className="h-7 sm:h-8" variant="white" />
          <p className="mt-5 max-w-[32ch] text-[length:var(--font-size-body)] md:mt-6 md:text-[length:var(--font-size-foot-link)] leading-relaxed text-[color:var(--color-footer-link)]">
            {tagline}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="mb-5 text-[length:var(--font-size-h4)] font-normal text-white md:mb-6 md:font-light md:text-[length:var(--font-size-foot-head)]">
            {pagesHeading}
          </p>
          <ul className="flex flex-col gap-3.5 md:gap-4">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-3">
          <p className="mb-5 text-[length:var(--font-size-h4)] font-normal text-white md:mb-6 md:font-light md:text-[length:var(--font-size-foot-head)]">
            {servicesHeading}
          </p>
          <ul className="flex flex-col gap-3.5 md:gap-4">
            {services.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            {links.map((item) => (
              <li key={item.href} className="mt-2">
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {`${item.label} ↗`}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Container width="chrome">
        <div className="flex flex-col gap-2 border-t border-[var(--color-line)] py-8 text-[length:var(--font-size-body)] text-[color:var(--color-footer-link)] md:text-[length:var(--font-size-small)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {copyright}
          </p>
          <nav aria-label={legalHeading} className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className="tap hover:text-white">
                {item.label}
              </Link>
            ))}
            <CookiePreferencesButton label={cookieLabel} className="tap text-left hover:text-white" />
          </nav>
        </div>
      </Container>
    </footer>
  );
}
