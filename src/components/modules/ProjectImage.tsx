import Image from "next/image";
import { ImagePlaceholder } from "@/components/modules/ImagePlaceholder";
import type { Project } from "@/types/content";

interface ProjectImageProps {
  project: Project;
  /** The real supplied photo is a tall portrait shot — "top" keeps the sign in frame on wide crops. */
  position?: "center" | "top";
}

/** Real supplied image when the project has one (docs/09 §5); otherwise an honest placeholder. */
export function ProjectImage({ project, position = "center" }: ProjectImageProps) {
  if (project.image) {
    const fit = project.image.fit ?? "cover";
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes="(min-width: 640px) 50vw, 100vw"
        className={
          fit === "contain"
            ? "object-contain bg-[var(--color-paper-raised)]"
            : position === "top"
              ? "object-cover object-top"
              : "object-cover"
        }
      />
    );
  }
  return <ImagePlaceholder label={project.title} />;
}
