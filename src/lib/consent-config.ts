/**
 * The optional services this site is configured to use. Empty by default:
 * with no IDs set, no analytics or marketing script is ever loaded, with or
 * without consent. Set the IDs in the environment to switch a service on;
 * it then loads only after the visitor agrees to its category.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

export const hasAnalytics = GA_ID !== "";
export const hasMarketing = META_PIXEL_ID !== "";

/** The banner appears for first-time visitors only when an optional service exists. */
export const bannerEnabled = hasAnalytics || hasMarketing;
