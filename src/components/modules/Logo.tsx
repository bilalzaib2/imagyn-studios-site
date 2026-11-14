import Image from "next/image";
import { cn } from "@/lib/cn";

interface LogoProps {
  /** "black" on light surfaces, "white" on dark surfaces (footer, mobile nav overlay). */
  variant?: "black" | "white";
  className?: string;
}

/** The owner's real supplied logo (public/brand), not a text wordmark. */
export function Logo({ variant = "black", className }: LogoProps) {
  const src = variant === "white" ? "/brand/logo-white.svg" : "/brand/logo-black.svg";
  return (
    <Image
      src={src}
      alt="Imagyn Studios"
      width={220}
      height={50}
      priority
      className={cn("h-7 w-auto sm:h-8", className)}
    />
  );
}
