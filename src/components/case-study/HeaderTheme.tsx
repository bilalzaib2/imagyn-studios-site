"use client";

import { useEffect } from "react";

/**
 * Tells the fixed site header that the page behind it is light. The header
 * lives in the root layout and cannot see a project's theme, so the page
 * leaves a marker on <html> that the header's styles key off; it is removed
 * on leaving, so the homepage and every dark page keep the original header.
 */
export function HeaderTheme({ theme }: { theme: "light" }) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.headerTheme = theme;
    return () => {
      delete root.dataset.headerTheme;
    };
  }, [theme]);
  return null;
}
