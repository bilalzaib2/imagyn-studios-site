import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ProjectListing } from "@/lib/projects";

type Variant = "feature" | "wide" | "pair";

const frames: Record<Variant, string> = {
  feature: "aspect-[3/2] md:aspect-[2/1]",
  wide: "aspect-[3/2] md:aspect-[16/9]",
  pair: "aspect-[7/5]",
};

const sizes: Record<Variant, string> = {
  feature: "(min-width: 1920px) 1690px, 90vw",
  wide: "(min-width: 1920px) 1690px, 90vw",
  pair: "(min-width: 768px) 45vw, 92vw",
};

const titles: Record<Variant, string> = {
  feature: "text-[length:var(--font-size-display)] leading-[var(--leading-display)] tracking-[var(--tracking-display)]",
  wide: "text-[length:var(--font-size-h2)] leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]",
  pair: "text-[length:var(--font-size-h3)] leading-[var(--leading-h3)] tracking-[var(--tracking-heading)]",
};

/**
 * A portfolio entry on /work. The artwork leads: the frame is the
 * project's own hero at (or very near) its true proportions, the title
 * sits below it, and metadata stays quiet. Hover only scales the image
 * a few percent and dims the title — no overlays, no badges.
 */
export function ProjectCard({ project, variant, priority = false }: { project: ProjectListing; variant: Variant; priority?: boolean }) {
  const { image } = project;
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className={cn("relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)]", frames[variant])}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes[variant]}
          priority={priority}
          style={{ objectPosition: image.focal }}
          className="object-cover transition-transform duration-[var(--duration-slower)] ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
      </div>
      <div className={cn("mt-6 grid gap-x-[var(--grid-gap)] gap-y-3", variant !== "pair" && "md:grid-cols-12")}>
        <h2
          className={cn(
            "font-light text-[color:var(--color-text)] transition-opacity duration-[var(--duration-base)] group-hover:opacity-70",
            titles[variant],
            variant !== "pair" && "md:col-span-7",
          )}
        >
          {project.title}
        </h2>
        <div className={cn(variant !== "pair" && "md:col-span-4 md:col-start-9 md:self-end")}>
          <p className="text-[length:var(--font-size-body)] text-[color:var(--color-text-muted)]">{project.summary}</p>
          <p className="mt-2 text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
            {project.concept ?? project.categories.join(", ")}
          </p>
        </div>
      </div>
    </Link>
  );
}
