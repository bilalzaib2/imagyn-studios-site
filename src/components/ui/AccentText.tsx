import { Fragment } from "react";

/**
 * Renders `*phrase*` in the Gloock accent face; everything else stays in the
 * body grotesk. Keeps accent placement in content, not in markup, and makes
 * overuse easy to spot (D-034: serif sparingly).
 */
export function AccentText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <span key={i} className="accent">
            {part.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
