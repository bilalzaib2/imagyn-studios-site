export type PillarSlug = "branding-design" | "shopify-commerce" | "ai-digital-products";

export interface Pillar {
  slug: PillarSlug;
  shortName: string;
  name: string;
  tagline: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceGroup {
  title: string;
  items: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  /** "cover" crops to fill the frame (photography, mockups); "contain" keeps the whole composition visible — logos, flat layouts, typography specimens, anything a crop would cut into. Defaults to "cover". */
  fit?: "cover" | "contain";
  /** CSS object-position, e.g. "38% 50%". Framing only: it shifts which part of the artwork stays in frame so a crop never cuts through a logo, packaging label or typography (D-033). */
  focal?: string;
}

/**
 * A portfolio project as it will eventually come from Sanity (docs/09 §3.2).
 * `placeholder: true` marks projects with no supplied, approved assets yet —
 * CLAUDE.md §6 requires these to render as clearly labelled placeholders,
 * never invented names or imagery. `year` and `services` stay as explicit
 * "TBC" placeholders for the same reason — never a plausible-looking date
 * or scope that could be mistaken for a real fact.
 */
export interface Project {
  slug: string;
  title: string;
  summary: string;
  category?: string;
  /** Short factual brief, built only from what the supplied material directly shows — never invented scope or results. */
  overview?: string;
  pillar: PillarSlug;
  placeholder: boolean;
  year: string;
  services: string[];
  /** "self-initiated" renders the concept label and `disclaimer` wherever the project appears (D-033). Defaults to "client" when omitted. */
  projectType?: "client" | "self-initiated";
  /** Verbatim owner-approved non-affiliation wording. Required for every "self-initiated" project. */
  disclaimer?: string;
  /** Set only once the owner has supplied and approved a real image (docs/09 §5). Omitted → render ImagePlaceholder. */
  image?: GalleryImage;
  /** Additional supplied images beyond the featured one — the full case-study sequence. */
  gallery?: GalleryImage[];
}

export interface ProcessStep {
  title: string;
  body: string;
}

/** Distinct supporting content per pillar, so the three service pages read differently while sharing one template and design system. */
export interface PillarDetail {
  process: ProcessStep[];
  highlight: {
    title: string;
    body: string;
  };
}

/** A sized image for the homepage compositions. Dimensions are the delivered file's, so next/image can reserve space without layout shift. */
export interface SizedImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position. See GalleryImage.focal — framing only, never a crop through a brand mark. */
  focal?: string;
}

/**
 * A Selected-work card (spec §6 row 4). `projectType: "self-initiated"`
 * makes the card carry the concept label in place of a discipline (D-033),
 * so the label travels with the name wherever the project appears.
 */
export interface WorkFeature {
  slug: string;
  title: string;
  discipline: string;
  projectType: "client" | "self-initiated";
  image: SizedImage;
  /**
   * How the card frames its image inside the shared 4:5 showcase frame.
   * "artwork" (default) bleeds a photographic mockup edge to edge — branding,
   * packaging, signage, print. "screen" insets a real website or product
   * screenshot in a restrained browser frame, so commerce work reads as a
   * site rather than as a photograph, without a second visual language.
   * Both share the carousel's framing, spacing, typography and motion.
   *
   * No project uses "screen" yet: there is no real storefront screenshot in
   * the repo or the owner's archive (only campaign banners), and CLAUDE.md §6
   * forbids inventing one. It is wired and ready for supplied or captured
   * screenshots.
   */
  presentation?: "artwork" | "screen";
}

export interface Artefact {
  project: string;
  image: SizedImage;
}

/**
 * A live Shopify storefront Imagyn built. Unlike a case study these link
 * out to the running shop, so `url` is external and the logo is the
 * clickable mark. Screenshots are real captures of the live site — never a
 * rendered or invented page (CLAUDE.md §6).
 */
export interface StoreFeature {
  name: string;
  /** Display form, without protocol, e.g. "clubmaru.co". */
  domain: string;
  url: string;
  logo: SizedImage;
  screenshot: SizedImage;
}

/**
 * One card in the homepage showcase. Branding projects and Shopify
 * storefronts are normalised to this shape so a single carousel renders
 * both with the same frame, spacing, typography and motion — only
 * `presentation` differs (see WorkFeature.presentation).
 */
export interface ShowcaseCard {
  key: string;
  title: string;
  discipline: string;
  href: string;
  /** Storefronts open the live shop in a new tab; projects stay in-app. */
  external?: boolean;
  image: SizedImage;
  presentation: "artwork" | "screen";
  /** Set for storefronts: the clickable brand mark shown in place of a text title. */
  logo?: SizedImage;
  /** Set for storefronts: shown in the frame's browser bar. */
  domain?: string;
}

/* ────────────────────────────────────────────────────────────────────────
 * Case-study content model — CMS-ready (Phase 2, D-040)
 *
 * Shaped so a Sanity schema can back it later without redesigning any
 * component. The mapping is deliberately one-to-one:
 *   ImageRef        → Sanity image asset (focal → hotspot)
 *   CaseStudyBlock  → an array of block objects, drag-reorderable in Studio
 *   CaseStudy       → the `project` document type
 *
 * The rule that makes the migration cheap: no component imports the project
 * array. Everything reads through `src/lib/projects.ts`, so swapping the
 * source for Sanity queries touches that one file.
 * ──────────────────────────────────────────────────────────────────────── */

export type PublishStatus = "draft" | "published";

/** An image with everything needed to render it without layout shift. */
export interface ImageRef {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position. Framing only — never a crop through a brand mark (D-033). → Sanity hotspot. */
  focal?: string;
  /** "contain" for flat plates (logos, palettes, type specimens) a crop would cut into. */
  fit?: "cover" | "contain";
  caption?: string;
}

/**
 * One block in a case study's editorial sequence. A discriminated union, so
 * adding a block type is one component plus one line in the renderer's
 * registry — never a conditional branch inside a page.
 */
export type CaseStudyBlock =
  /**
   * A single image.
   *   bleed — edge to edge, no gutter
   *   wide  — the editorial stage (96rem), for the primary compositions
   *   full  — the 78rem reading measure, for quieter supporting frames
   *   inset — narrower and aligned left or right; any `caption` is set in
   *           the facing columns, so the open space reads as composition
   *           rather than as a gap (D-043)
   */
  | {
      type: "media";
      /** "stage" runs near the full viewport width with a gutter either side. */
      layout: "bleed" | "stage" | "wide" | "full" | "inset";
      align?: "left" | "center" | "right";
      width?: "half" | "two-thirds" | "full";
      /** "square" drops the rounded corners, for imagery that should read as a plate rather than a card. */
      frame?: "rounded" | "square";
      image: ImageRef;
    }
  /** Two images side by side; `ratio` sets the split. */
  | {
      type: "mediaPair";
      ratio?: "50-50" | "60-40" | "40-60";
      frame?: "rounded" | "square";
      /** Vertical alignment of the two images when their heights differ. */
      align?: "start" | "center" | "end";
      images: [ImageRef, ImageRef];
    }
  /** A large typographic statement. `muted` continues the sentence in the quieter tone. Describes the work; never claims an outcome. */
  | { type: "statement"; text: string; muted?: string }
  /** One image beside editorial text, on the 12-column grid. `side` is where the image sits. */
  | { type: "feature"; side?: "left" | "right"; frame?: "rounded" | "square"; image: ImageRef; heading?: string; body: string }
  /**
   * A full-bleed band with its own background, wrapping a run of blocks.
   * `background` is any CSS colour (so a project can pick it from its own
   * artwork); `ink` is the text tone that stays legible on it. Used to let a
   * project leave the site's dark surface where its imagery calls for it.
   */
  | {
      type: "stage";
      background: string;
      ink: "light" | "dark";
      /** Vertical rhythm of the band: "tight" for a short passage, "none" when the image supplies its own air. */
      spacing?: "default" | "tight" | "none";
      blocks: CaseStudyBlock[];
    }
  /**
   * A numbered editorial section marker. Titles and notes describe what the
   * following artwork shows — never a brief, strategy or outcome that was
   * never written (CLAUDE.md §6).
   */
  | { type: "chapter"; index?: string; title: string; note?: string }
  /** An even gallery: clean side-by-side imagery with optional captions. */
  | { type: "gallery"; columns?: 2 | 3; images: ImageRef[] }
  /**
   * An art-directed grid of mixed proportions. Each item names the cells it
   * occupies on a 4-column desktop grid, so mockups compose asymmetrically
   * instead of tiling.
   */
  | { type: "bento"; items: { image: ImageRef; span?: "1x1" | "2x1" | "1x2" | "2x2" }[] }
  /** A large pull-quote. Only ever real, attributed words — never written to fill space. */
  | { type: "quote"; text: string; attribution?: string }
  | { type: "text"; heading?: string; body: string }
  /** Colour values. Only used where a brandbook actually documents them. */
  | {
      type: "palette";
      note?: string;
      /** "square" gives flat swatches instead of rounded cards; "wide" aligns them with the editorial stage. */
      frame?: "rounded" | "square";
      width?: "text" | "wide";
      swatches: { name: string; hex: string }[];
    }
  /** Website work: real captures shown in the browser frame used on the homepage. */
  | { type: "screens"; domain?: string; images: ImageRef[] }
  /** Optional video. `poster` is required so nothing autoplays into an empty frame. */
  | { type: "video"; src: string; poster: ImageRef; caption?: string };

export interface CaseStudy {
  slug: string;
  title: string;
  /** One line under the title. */
  summary: string;
  status: PublishStatus;
  publishedAt?: string;
  /** Homepage featured selection and its ordering. */
  featured?: boolean;
  featuredOrder?: number;
  /** Ordering on /work. */
  order?: number;
  /** Tag pills under the title. */
  categories: string[];
  pillar: PillarSlug;
  projectType: "client" | "self-initiated";
  /**
   * The project's default presentation pattern. A hint for a CMS editor and
   * for the intro's proportions — not a constraint: `blocks` stays free, so
   * one project can combine editorial chapters, a bento grid and a browser
   * showcase in any order (D-043).
   */
  presentation?: "editorial" | "bento" | "gallery" | "showcase";
  /**
   * Page surface. "dark" is the site default; "light" gives the case study a
   * white page with near-black type, leaving colour to the project's own
   * stages. Each project chooses; nothing forces one look.
   */
  theme?: "dark" | "light";
  /** One line above the title, e.g. what kind of project this is. */
  kicker?: string;
  /**
   * "stages": top-level blocks are `stage` bands that supply their own
   * background and spacing, so the sequence is not held in one dark column.
   * Default "contained" is the original single-surface flow.
   */
  flow?: "contained" | "stages";
  /** "cinematic" crops the hero to a wide frame and runs it edge to edge. */
  heroLayout?: "natural" | "cinematic";
  /** Required for every self-initiated project (D-033/D-037). */
  disclaimer?: string;
  /** Paragraphs for the About panel. Only what the material supports. */
  about?: string[];
  /** Flexible key/value rows — no hardcoded Year/Client fields, so a row that can't be filled truthfully is simply absent. */
  details: { label: string; value: string }[];
  /**
   * Homepage showcase card. Optional: a project without it still appears,
   * using its `cover` and its categories, so a new project joins the
   * carousel automatically. Set it when the portrait frame would cut the
   * mark in the cover: a different image, a focal point, or a shorter label.
   */
  card?: { image: ImageRef; label: string };
  /** Card image for /work and related-project links. */
  cover?: ImageRef;
  hero?: ImageRef;
  blocks: CaseStudyBlock[];
  /** Live site, for commerce work. */
  websiteUrl?: string;
  /** Explicit related projects; falls back to adjacency when unset. */
  relatedSlugs?: string[];
  seo?: { title?: string; description?: string; ogImage?: string };
}
