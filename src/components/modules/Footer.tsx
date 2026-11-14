import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Logo } from "@/components/modules/Logo";
import { footerNav, footerServicesNav } from "@/lib/content";

const linkClass =
  "text-[length:var(--font-size-body)] text-[color:var(--color-footer-link)] transition-colors md:text-[length:var(--font-size-foot-link)] duration-[var(--duration-fast)] hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-footer-bg)] border-t border-[var(--color-line)]">
      <Container width="chrome" className="grid gap-12 pb-12 pt-12 md:grid-cols-12 md:pb-16 md:pt-24">
        <div className="md:col-span-5">
          <Logo className="h-7 sm:h-8" variant="white" />
          <p className="mt-5 max-w-[32ch] text-[length:var(--font-size-body)] md:mt-6 md:text-[length:var(--font-size-foot-link)] leading-relaxed text-[color:var(--color-footer-link)]">
            A design-first studio for brands, storefronts and digital products.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="mb-5 text-[length:var(--font-size-h4)] font-normal text-white md:mb-6 md:font-light md:text-[length:var(--font-size-foot-head)]">
            Pages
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
            Services
          </p>
          <ul className="flex flex-col gap-3.5 md:gap-4">
            {footerServicesNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="https://www.behance.net/bilalzaib"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Behance ↗
              </a>
            </li>
          </ul>
        </nav>
      </Container>

      <Container width="chrome">
        <div className="flex flex-col gap-2 border-t border-[var(--color-line)] py-8 text-[length:var(--font-size-body)] text-[color:var(--color-footer-link)] md:text-[length:var(--font-size-small)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Imagyn Studios</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
