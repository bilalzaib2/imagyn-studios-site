import Image from "next/image";
import type { ImageRef } from "@/types/content";

/**
 * A real storefront capture in the same restrained browser chrome the
 * homepage showcase and the commerce case studies use. The capture is shown
 * whole, at its true proportions — a desktop page cropped to a tall frame
 * loses the shop's own navigation.
 */
export function BrowserFrame({ image, domain, sizes, priority }: { image: ImageRef; domain: string; sizes: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-bg-card)]">
      <div className="flex items-center gap-2 bg-[var(--color-bg-light)] px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="block size-2 rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
          <span className="block size-2 rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
          <span className="block size-2 rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-[var(--radius-pill)] bg-white px-4 py-0.5 text-[length:var(--font-size-micro)] text-[color:var(--color-text-muted-on-light)]">
          {domain}
        </span>
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full transition-transform duration-[var(--duration-slower)] ease-[var(--ease-out)] group-hover:scale-[1.015]"
      />
    </div>
  );
}
