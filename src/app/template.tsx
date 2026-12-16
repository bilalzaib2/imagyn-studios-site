import { ViewTransition } from "react";

/**
 * Route transitions. A template re-mounts on every navigation, so the old
 * page exits and the new one enters through the browser's View Transitions
 * API (React's <ViewTransition>; Next.js navigations are transitions).
 * Navigation is never delayed: the browser animates snapshots after the new
 * page is ready. Without browser support, pages swap instantly as before.
 * Timing lives in globals.css (.page-enter / .page-exit).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
