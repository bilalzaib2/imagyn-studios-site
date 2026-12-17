import type { CaseStudy } from "@/types/content";

/**
 * Portfolio projects, as editorial case studies (D-040).
 *
 * This array is the stand-in for the CMS dataset. It is read only through
 * `src/lib/projects.ts` — see that file for why. When Sanity is connected,
 * this file is deleted and those accessors query Sanity instead; no
 * component changes.
 *
 * Content integrity (CLAUDE.md §6) governs every field here. `about`
 * paragraphs describe only what the supplied artwork visibly shows. There
 * are no invented briefs, strategies, results, dates, metrics, awards or
 * specifications anywhere in this file. A `details` row that cannot be
 * filled truthfully is omitted rather than guessed — which is why no
 * project publishes a year (D-OPEN-27).
 */

const GARNIER_DISCLAIMER =
  "Self-initiated rebranding concept by Imagyn Studios. Not commissioned by, affiliated with, or endorsed by Garnier or L'Oréal. Garnier is a trademark of its respective owner.";

const INSIGNIA_DISCLAIMER =
  "This is an independent, self-initiated rebranding concept. It is not commissioned, endorsed by, or affiliated with Insignia.";

const ORLI_DISCLAIMER =
  "Orli is a fictional product concept, created by Imagyn Studios on its own initiative. It is not a real or commercially available brand, and the name has not been cleared for commercial use. Product, retail and campaign mockups are AI-assisted visualisations.";

export const caseStudies: CaseStudy[] = [
  {
    slug: "garnier",
    title: "Garnier",
    kicker: "Self-initiated, unofficial rebranding concept",
    summary: "A mint-green identity system, carried from packaging through to retail and out-of-home.",
    status: "published",
    featured: true,
    featuredOrder: 1,
    order: 1,
    categories: ["Brand Identity", "Packaging", "Retail & Signage"],
    pillar: "branding-design",
    card: {
      label: "Self-initiated rebranding concept",
      image: {
        src: "/work/garnier/products.jpg",
        alt: "Garnier rebranding concept: face cream jar, face wash tube and shampoo bottle in mint green",
        width: 2000,
        height: 2000,
        focal: "38% 50%",
      },
    },
    projectType: "self-initiated",
    disclaimer: GARNIER_DISCLAIMER,
    about: [
      "An independent, unofficial rebranding concept, made by Imagyn Studios on its own initiative rather than for a client.",
      "The study redraws the wordmark and applies a soft mint-green system across skincare and haircare packaging, then carries it outward, into shelf and storefront retail, exhibition, and large-format out-of-home.",
    ],
    // The kicker and tags already carry project type and discipline; repeating them as rows only lengthens the opening.
    details: [],
    cover: {
      src: "/work/garnier/products.jpg",
      alt: "Garnier rebranding concept: face cream jar, face wash tube and shampoo bottle in mint green",
      width: 2000,
      height: 2000,
      focal: "38% 50%",
    },
    hero: {
      src: "/work/garnier/facade.jpg",
      alt: "Garnier rebranding concept: the redrawn wordmark on a mint façade above arched windows",
      width: 2880,
      height: 1893,
      focal: "50% 36%",
    },
    presentation: "editorial",
    theme: "light",
    flow: "stages",
    heroLayout: "cinematic",
    blocks: [
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "statement",
            text: "A softer mint, a brighter green, and a wordmark with a leaf.",
            muted: "Applied from the bottle to the building.",
          },
        ],
      },
      {
        // Light ground, so the pale packaging photography is not sitting in a black frame.
        type: "stage",
        background: "#e4f9f0",
        ink: "dark",
        blocks: [
          {
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/garnier/bottles.jpg",
              alt: "Garnier concept packaging: aloe vera gel, deep clean face wash and a face cream jar beside a pale mineral stone",
              width: 2880,
              height: 1920,
            },
          },
          {
            type: "feature",
            side: "left",
            frame: "square",
            image: {
              src: "/work/garnier/products.jpg",
              alt: "Garnier concept packaging trio: face cream jar, deep clean face wash and Fructis shampoo on linen",
              width: 2000,
              height: 2000,
            },
            body: "One mint body, one bright green label and one wordmark hold three different pack formats together as a single range.",
          },
        ],
      },
      {
        // A neutral warm grey after the mint band, so the packaging is bracketed by quiet ground.
        type: "stage",
        background: "#f1f0ec",
        ink: "dark",
        blocks: [
          {
            type: "mediaPair",
            ratio: "60-40",
            frame: "square",
            images: [
              {
                src: "/work/garnier/storefront.jpg",
                alt: "Garnier concept: illuminated fascia sign above a store entrance",
                width: 2000,
                height: 1333,
              },
              {
                src: "/work/garnier/wobbler.jpg",
                alt: "Garnier concept: a mint shelf wobbler reading Exclusive Deals on a retail rail",
                width: 2000,
                height: 1333,
              },
            ],
          },
        ],
      },
      {
        // White, so the mint billboard carries the band. The billboard source is 1600×1200; at the stage width it is shown at roughly
        // its native size on desktop, so it leads the band without being upscaled (D-033).
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        spacing: "tight",
        blocks: [
          {
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/garnier/billboard.jpg",
              alt: "Garnier concept billboard reading Whole Some Care Solution on a building façade",
              width: 1600,
              height: 1200,
            },
          },
          {
            type: "statement",
            text: "At building scale the wordmark needs no panel,",
            muted: "only open colour.",
          },
        ],
      },
      {
        // The stand photograph sits on a flat #e4f9f0; the band uses the same value,
        // so the image dissolves into the page instead of reading as a boxed picture.
        type: "stage",
        background: "#e4f9f0",
        ink: "dark",
        spacing: "none",
        blocks: [
          {
            type: "media",
            layout: "bleed",
            image: {
              src: "/work/garnier/stand.jpg",
              alt: "Garnier concept exhibition stand in mint, carrying the line green beauty for all of us",
              width: 2000,
              height: 1333,
            },
          },
        ],
      },
    ],
    relatedSlugs: ["pge-smart-tech", "g3it"],
    seo: {
      title: "Garnier: Self-initiated rebranding concept",
      description:
        "A self-initiated Garnier rebranding concept by Imagyn Studios, applying a mint-green identity system across packaging, retail, signage and out-of-home. Not affiliated with Garnier or L'Oréal.",
      ogImage: "/work/garnier/facade.jpg",
    },
  },
  {
    slug: "pge-smart-tech",
    title: "PGE Smart Tech",
    summary: "Brand identity and guidelines for an IT and digital solutions company, from mark to signage.",
    status: "published",
    featured: true,
    featuredOrder: 3,
    order: 2,
    categories: ["Brand Identity", "Brand Guidelines", "Signage"],
    pillar: "branding-design",
    card: {
      label: "Brand identity & guidelines",
      image: { src: "/work/pge-smart-tech/glass-sign.jpg", alt: "PGE Smart Tech blue glass sign mounted on a white wall", width: 2880, height: 2028 },
    },
    projectType: "client",
    theme: "light",
    flow: "stages",
    heroLayout: "cinematic",
    about: [
      "A brand identity and full guidelines system for PGE Smart Tech, an IT and digital solutions company.",
      "The system is built on a chevron mark and a blue-to-moonstone gradient, documented across logo construction, colour, typography and application, then applied to signage, an app icon and everyday collateral.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Typeface", value: "Newblack" },
    ],
    cover: { src: "/work/pge-smart-tech/hanging-sign.jpg", alt: "PGE Smart Tech hanging sign", width: 2131, height: 2079 },
    hero: {
      src: "/work/pge-smart-tech/wordmark-glow.jpg",
      alt: "PGE Smart Tech wordmark on a deep blue gradient",
      width: 1800,
      height: 1267,
      focal: "50% 52%",
    },
    blocks: [
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "statement",
            text: "A chevron mark and a gradient from deep blue to moonstone,",
            muted: "set in one typeface, Newblack.",
          },
          {
            // Pale line art on white: the image is the page, with no frame to lift it off it.
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/pge-smart-tech/wordmark-iso.jpg",
              alt: "PGE Smart Tech wordmark built over an isometric construction grid",
              width: 2000,
              height: 1408,
            },
          },
        ],
      },
      {
        // The one dark moment: the brand gradient itself, edge to edge.
        type: "stage",
        background: "#04070d",
        ink: "light",
        spacing: "none",
        blocks: [
          {
            type: "media",
            layout: "bleed",
            image: {
              src: "/work/pge-smart-tech/gradient.jpg",
              alt: "PGE Smart Tech brand gradient, blue through cyan, carrying the line innovate integrate elevate",
              width: 1700,
              height: 1197,
            },
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            // Read directly from the brandbook's colour page — not sampled or inferred.
            type: "palette",
            frame: "square",
            width: "wide",
            swatches: [
              { name: "True Blue", hex: "#106AAC" },
              { name: "Moonstone", hex: "#4EB0B9" },
              { name: "Black", hex: "#000000" },
            ],
          },
          {
            type: "mediaPair",
            ratio: "50-50",
            frame: "square",
            images: [
              { src: "/work/pge-smart-tech/app-icon.jpg", alt: "PGE Smart Tech app icon, the chevron mark on a dark tile", width: 2000, height: 1408 },
              { src: "/work/pge-smart-tech/typography.jpg", alt: "PGE Smart Tech typography specimen set in Newblack", width: 2000, height: 1408 },
            ],
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        spacing: "none",
        blocks: [
          {
            type: "media",
            layout: "bleed",
            image: {
              src: "/work/pge-smart-tech/glass-sign.jpg",
              alt: "PGE Smart Tech blue glass sign mounted on a white wall",
              width: 2880,
              height: 2028,
            },
          },
        ],
      },
      {
        // White, so the lanyard photograph's own pale edge strip disappears into the page.
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "mediaPair",
            ratio: "40-60",
            frame: "square",
            align: "end",
            images: [
              { src: "/work/pge-smart-tech/lanyard.jpg", alt: "PGE Smart Tech lanyard and pass", width: 2000, height: 1408 },
              { src: "/work/pge-smart-tech/hanging-sign.jpg", alt: "PGE Smart Tech hanging sign carrying the company line", width: 2131, height: 2079 },
            ],
          },
        ],
      },
    ],
    relatedSlugs: ["g3it", "garnier"],
    seo: {
      title: "PGE Smart Tech: Brand identity & guidelines",
      description:
        "Brand identity and guidelines for PGE Smart Tech by Imagyn Studios: chevron mark, blue and moonstone palette, Newblack typography, and signage applications.",
      ogImage: "/work/pge-smart-tech/wordmark-glow.jpg",
    },
  },
  {
    slug: "g3it",
    title: "G3IT",
    summary: "A grid-built wordmark and full brand system for Group Three, an IT solutions company.",
    status: "published",
    featured: true,
    featuredOrder: 2,
    order: 3,
    categories: ["Brand Identity", "Brand Guidelines", "Stationery"],
    pillar: "branding-design",
    card: {
      label: "Brand identity & guidelines",
      image: { src: "/work/g3it/wall-sign.jpg", alt: "Group Three (G3IT) wall sign on a concrete façade", width: 2396, height: 2880 },
    },
    projectType: "client",
    theme: "light",
    flow: "stages",
    about: [
      "Brand identity and guidelines for Group Three (G3IT), an IT solutions company.",
      "The wordmark is constructed on a modular grid, which then becomes the system's organising device, carried through colour, typography, stationery, signage and a desktop site.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Typeface", value: "Zero Sans" },
    ],
    cover: { src: "/work/g3it/wall-sign.jpg", alt: "Group Three (G3IT) wall sign on a tiled façade", width: 2396, height: 2880 },
    // The guidelines cover: a flat teal field, so it runs at its own proportions, uncropped.
    hero: {
      src: "/work/g3it/cover.jpg",
      alt: "Group Three brand guidelines cover: the G3IT mark on a teal grid field",
      width: 2000,
      height: 1125,
    },
    blocks: [
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "statement",
            text: "A wordmark built on a grid,",
            muted: "and a grid that organises everything around it.",
          },
          {
            type: "mediaPair",
            ratio: "60-40",
            frame: "square",
            align: "end",
            images: [
              {
                src: "/work/g3it/grid-construction.jpg",
                alt: "The G3IT wordmark constructed on its modular grid",
                width: 2000,
                height: 1125,
              },
              {
                src: "/work/g3it/palette.jpg",
                alt: "G3IT mark construction drawing, showing the wordmark's proportions",
                width: 2000,
                height: 1562,
              },
            ],
          },
          {
            type: "palette",
            frame: "square",
            width: "wide",
            swatches: [
              { name: "Off White", hex: "#F2F2F2" },
              { name: "Strong Cyan", hex: "#00CFC2" },
              { name: "Very Dark Cyan", hex: "#005654" },
            ],
          },
        ],
      },
      {
        // The specimen is set on the brand's own Off White, so the band matches it and the type sits on the page.
        type: "stage",
        background: "#f2f2f2",
        ink: "dark",
        spacing: "none",
        blocks: [
          {
            type: "media",
            layout: "bleed",
            image: {
              src: "/work/g3it/typography.jpg",
              alt: "G3IT typography specimen set in Zero Sans",
              width: 2000,
              height: 1125,
            },
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/g3it/type-composition.jpg",
              alt: "Group Three typographic composition built from the brand's modular grid",
              width: 2000,
              height: 1125,
            },
          },
        ],
      },
      {
        // A pale grey-teal, taken from the concrete and fabric in the mockups themselves.
        type: "stage",
        background: "#e3ebea",
        ink: "dark",
        blocks: [
          {
            type: "mediaPair",
            ratio: "40-60",
            frame: "square",
            align: "end",
            images: [
              {
                src: "/work/g3it/wall-sign.jpg",
                alt: "Group Three wall sign on a tiled façade",
                width: 2396,
                height: 2880,
              },
              {
                src: "/work/g3it/tote-bag.jpg",
                alt: "Group Three teal tote bag on a concrete slab",
                width: 2000,
                height: 1562,
              },
            ],
          },
        ],
      },
      {
        // The stationery capture is lower resolution than the rest, so it is held to seven
        // columns rather than run wide (D-033).
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "feature",
            side: "right",
            frame: "square",
            image: {
              src: "/work/g3it/cards.jpg",
              alt: "Group Three business cards in teal and off white",
              width: 2000,
              height: 1125,
            },
            body: "Teal, off white and the grid mark carry through to the stationery.",
          },
        ],
      },
    ],
    relatedSlugs: ["pge-smart-tech", "garnier"],
    seo: {
      title: "G3IT: Brand identity & guidelines",
      description:
        "Brand identity and guidelines for Group Three (G3IT) by Imagyn Studios: a grid-built wordmark, cyan palette, Zero Sans typography, stationery and signage.",
      ogImage: "/work/g3it/type-composition.jpg",
    },
  },
  {
    slug: "clubmaru",
    title: "Clubmaru",
    summary: "Fashion and leather outerwear, sold through a clean editorial storefront.",
    status: "published",
    order: 4,
    categories: ["Shopify", "E-commerce"],
    pillar: "shopify-commerce",
    projectType: "client",
    websiteUrl: "https://clubmaru.co",
    about: [
      "A Shopify storefront built by Imagyn Studios, live at clubmaru.co.",
      "The screenshots below are captures of the running shop. No performance, revenue or conversion claims are made, none have been verified.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Shopify storefront" },
      { label: "Live site", value: "clubmaru.co" },
    ],
    cover: { src: "/work/shopify/clubmaru/storefront.jpg", alt: "Clubmaru storefront homepage, a full-bleed campaign image under the maru wordmark", width: 1800, height: 949 },
    blocks: [
      {
        type: "screens",
        domain: "clubmaru.co",
        images: [
          { src: "/work/shopify/clubmaru/storefront.jpg", alt: "Clubmaru storefront homepage, a full-bleed campaign image under the maru wordmark", width: 1800, height: 949 },
          { src: "/work/shopify/clubmaru/storefront-2.jpg", alt: "Clubmaru storefront, product listing", width: 1800, height: 918 },
        ],
      },
    ],
    seo: {
      title: "Clubmaru: Shopify storefront",
      description: "Fashion and leather outerwear, sold through a clean editorial storefront. A Shopify storefront designed and built by Imagyn Studios.",
      ogImage: "/work/shopify/clubmaru/storefront.jpg",
    },
  },
  {
    slug: "aftermath",
    title: "Aftermath",
    summary: "A monochrome streetwear storefront built around large campaign photography.",
    status: "published",
    order: 5,
    categories: ["Shopify", "E-commerce"],
    pillar: "shopify-commerce",
    projectType: "client",
    websiteUrl: "https://aftermathshop.com",
    about: [
      "A Shopify storefront built by Imagyn Studios, live at aftermathshop.com.",
      "The screenshots below are captures of the running shop. No performance, revenue or conversion claims are made, none have been verified.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Shopify storefront" },
      { label: "Live site", value: "aftermathshop.com" },
    ],
    cover: { src: "/work/shopify/aftermath/storefront.jpg", alt: "Aftermath storefront homepage with full-width campaign photography", width: 1800, height: 937 },
    blocks: [
      {
        type: "screens",
        domain: "aftermathshop.com",
        images: [
          { src: "/work/shopify/aftermath/storefront.jpg", alt: "Aftermath storefront homepage with full-width campaign photography", width: 1800, height: 937 },
          { src: "/work/shopify/aftermath/storefront-2.jpg", alt: "Aftermath storefront, product listing", width: 1800, height: 909 },
        ],
      },
    ],
    seo: {
      title: "Aftermath: Shopify storefront",
      description: "A monochrome streetwear storefront built around large campaign photography. A Shopify storefront designed and built by Imagyn Studios.",
      ogImage: "/work/shopify/aftermath/storefront.jpg",
    },
  },
  {
    slug: "titli-by-sara",
    title: "Titli by Sara",
    summary: "Ready-to-wear ethnic clothing, presented through seasonal collection storytelling.",
    status: "published",
    order: 6,
    categories: ["Shopify", "E-commerce"],
    pillar: "shopify-commerce",
    projectType: "client",
    websiteUrl: "https://titlibysara.com",
    about: [
      "A Shopify storefront built by Imagyn Studios, live at titlibysara.com.",
      "The screenshots below are captures of the running shop. No performance, revenue or conversion claims are made, none have been verified.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Shopify storefront" },
      { label: "Live site", value: "titlibysara.com" },
    ],
    cover: { src: "/work/shopify/titli-by-sara/storefront.jpg", alt: "Titli by Sara storefront homepage showing seasonal collections", width: 1800, height: 935 },
    blocks: [
      {
        type: "screens",
        domain: "titlibysara.com",
        images: [
          { src: "/work/shopify/titli-by-sara/storefront.jpg", alt: "Titli by Sara storefront homepage showing seasonal collections", width: 1800, height: 935 },
        ],
      },
    ],
    seo: {
      title: "Titli by Sara: Shopify storefront",
      description: "Ready-to-wear ethnic clothing, presented through seasonal collection storytelling. A Shopify storefront designed and built by Imagyn Studios.",
      ogImage: "/work/shopify/titli-by-sara/storefront.jpg",
    },
  },
  {
    slug: "grace-store",
    title: "Grace Store",
    summary: "A seasonal womenswear storefront built for high-volume campaign merchandising.",
    status: "published",
    order: 7,
    categories: ["Shopify", "E-commerce"],
    pillar: "shopify-commerce",
    projectType: "client",
    websiteUrl: "https://gracestore.pk",
    about: [
      "A Shopify storefront built by Imagyn Studios, live at gracestore.pk.",
      "The screenshots below are captures of the running shop. No performance, revenue or conversion claims are made, none have been verified.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Shopify storefront" },
      { label: "Live site", value: "gracestore.pk" },
    ],
    cover: { src: "/work/shopify/grace-store/storefront.jpg", alt: "Grace Store storefront homepage with a winter collection campaign", width: 1800, height: 937 },
    blocks: [
      {
        type: "screens",
        domain: "gracestore.pk",
        images: [
          { src: "/work/shopify/grace-store/storefront.jpg", alt: "Grace Store storefront homepage with a winter collection campaign", width: 1800, height: 937 },
          { src: "/work/shopify/grace-store/storefront-2.jpg", alt: "Grace Store storefront, collection listing", width: 1800, height: 905 },
        ],
      },
    ],
    seo: {
      title: "Grace Store: Shopify storefront",
      description: "A seasonal womenswear storefront built for high-volume campaign merchandising. A Shopify storefront designed and built by Imagyn Studios.",
      ogImage: "/work/shopify/grace-store/storefront.jpg",
    },
  },
  {
    slug: "asap-attire",
    title: "ASAP Attire",
    summary: "Graphic tees and hoodies, merchandised across a dense product-led storefront.",
    status: "published",
    order: 8,
    categories: ["Shopify", "E-commerce"],
    pillar: "shopify-commerce",
    projectType: "client",
    websiteUrl: "https://asapattire.com",
    about: [
      "A Shopify storefront built by Imagyn Studios, live at asapattire.com.",
      "The screenshots below are captures of the running shop. No performance, revenue or conversion claims are made, none have been verified.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Shopify storefront" },
      { label: "Live site", value: "asapattire.com" },
    ],
    cover: { src: "/work/shopify/asap-attire/storefront.jpg", alt: "ASAP Attire storefront homepage showing the hoodie range", width: 1800, height: 930 },
    blocks: [
      {
        type: "screens",
        domain: "asapattire.com",
        images: [
          { src: "/work/shopify/asap-attire/storefront.jpg", alt: "ASAP Attire storefront homepage showing the hoodie range", width: 1800, height: 930 },
        ],
      },
    ],
    seo: {
      title: "ASAP Attire: Shopify storefront",
      description: "Graphic tees and hoodies, merchandised across a dense product-led storefront. A Shopify storefront designed and built by Imagyn Studios.",
      ogImage: "/work/shopify/asap-attire/storefront.jpg",
    },
  },
  {
    slug: "afterhours",
    title: "Afterhours",
    summary: "Brand identity for Afterhours, a wellness and self-care brand.",
    status: "published",
    order: 9,
    categories: ["Brand Identity", "Packaging"],
    pillar: "branding-design",
    card: {
      label: "Brand identity & packaging",
      image: { src: "/work/afterhours/storefront.jpg", alt: "Afterhours wordmark applied to storefront signage", width: 2000, height: 1408, focal: "46% 50%" },
    },
    theme: "light",
    projectType: "client",
    about: [
      "Afterhours makes soulful wellness essentials: magnesium lotion, shower steamers, a neck and shoulder relief roll-on. The identity system (wordmark, emblem, colour and brand applications) carries that calm, intimate tone from product to storefront.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Brand identity, Logo design, Brand guidelines" },
    ],
    cover: { src: "/work/afterhours/hero.jpg", alt: "Afterhours brand identity, close-up editorial cover", width: 2000, height: 1408 },
    hero: { src: "/work/afterhours/hero.jpg", alt: "Afterhours brand identity, close-up editorial cover", width: 2000, height: 1408 },
    blocks: [
      { type: "media", layout: "full", image: { src: "/work/afterhours/storefront.jpg", alt: "Afterhours wordmark applied to storefront signage", width: 2000, height: 1408 } },
      { type: "mediaPair", ratio: "50-50", images: [{ src: "/work/afterhours/logo.jpg", alt: "Afterhours emblem and wordmark lockup", width: 2000, height: 1408, fit: "contain" }, { src: "/work/afterhours/statement.jpg", alt: "Afterhours brand statement, “Wellness, beyond the day”", width: 2000, height: 1408, fit: "contain" }] },
    ],
    seo: {
      title: "Afterhours: Brand identity",
      description: "Brand identity for Afterhours, a wellness and self-care brand.",
      ogImage: "/work/afterhours/hero.jpg",
    },
  },
  {
    slug: "earthline",
    title: "Earthline",
    summary: "Brand identity for Earthline, a furniture brand.",
    status: "published",
    order: 10,
    categories: ["Brand Identity", "Packaging"],
    pillar: "branding-design",
    card: {
      label: "Brand identity & packaging",
      image: { src: "/work/earthline/lifestyle.jpg", alt: "Earthline wordmark displayed in a warm, furnished interior", width: 2000, height: 1408, focal: "52% 50%" },
    },
    theme: "light",
    projectType: "client",
    about: [
      "Earthline is a furniture brand built around timeless craftsmanship and natural materials. The identity (wordmark, wood-toned colour palette and brand applications) carries that same material honesty into every presentation.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Brand identity, Logo design, Packaging & presentation" },
    ],
    cover: { src: "/work/earthline/lifestyle.jpg", alt: "Earthline wordmark displayed in a warm, furnished interior", width: 2000, height: 1408 },
    hero: { src: "/work/earthline/lifestyle.jpg", alt: "Earthline wordmark displayed in a warm, furnished interior", width: 2000, height: 1408 },
    blocks: [
      { type: "media", layout: "full", image: { src: "/work/earthline/product-card.jpg", alt: "Earthline brand identity, product presentation card", width: 2000, height: 1408 } },
      { type: "mediaPair", ratio: "50-50", images: [{ src: "/work/earthline/wood-engraved.jpg", alt: "Earthline wordmark engraved into wood", width: 2000, height: 1408 }, { src: "/work/earthline/concrete-embossed.jpg", alt: "Earthline wordmark embossed on concrete", width: 2000, height: 1408 }] },
      { type: "media", layout: "full", image: { src: "/work/earthline/forest-icon.jpg", alt: "Earthline icon mark over a forest photograph", width: 2000, height: 1408 } },
      { type: "mediaPair", ratio: "50-50", images: [{ src: "/work/earthline/palette.jpg", alt: "Earthline colour palette, Vine, Bark, Fern", width: 2000, height: 1408, fit: "contain" }, { src: "/work/earthline/wood-grain-logo.jpg", alt: "Earthline logo engraved into wood grain", width: 2000, height: 1408 }] },
    ],
    seo: {
      title: "Earthline: Brand identity",
      description: "Brand identity for Earthline, a furniture brand.",
      ogImage: "/work/earthline/lifestyle.jpg",
    },
  },
  {
    slug: "fachwelt",
    title: "Fachwelt",
    summary: "Brand identity for Fachwelt, a residential construction company.",
    status: "published",
    order: 11,
    categories: ["Brand Identity"],
    pillar: "branding-design",
    card: {
      label: "Brand identity",
      image: { src: "/work/fachwelt/hero.jpg", alt: "Fachwelt brand identity: wordmark on glass building facade", width: 2000, height: 1408, focal: "50% 50%" },
    },
    theme: "light",
    projectType: "client",
    about: [
      "Fachwelt is a residential construction company built on trust, precision and lasting value. The identity (a geometric emblem, deep blue and mustard palette, and full brand guidelines) reflects that dependability across every touchpoint.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Brand identity, Logo design, Brand guidelines" },
    ],
    cover: { src: "/work/fachwelt/hero.jpg", alt: "Fachwelt brand identity, wordmark on glass building facade", width: 2000, height: 1408 },
    hero: { src: "/work/fachwelt/hero.jpg", alt: "Fachwelt brand identity, wordmark on glass building facade", width: 2000, height: 1408 },
    blocks: [
      { type: "media", layout: "full", image: { src: "/work/fachwelt/logo.jpg", alt: "Fachwelt logo lockup, emblem and wordmark", width: 2000, height: 1408, fit: "contain" } },
      { type: "media", layout: "full", image: { src: "/work/fachwelt/palette.jpg", alt: "Fachwelt colour palette, deep blue and mustard", width: 2000, height: 1408, fit: "contain" } },
    ],
    seo: {
      title: "Fachwelt: Brand identity",
      description: "Brand identity for Fachwelt, a residential construction company.",
      ogImage: "/work/fachwelt/hero.jpg",
    },
  },
  {
    slug: "satrang",
    title: "Satrang",
    summary: "E-commerce web design for Satrang, an apparel and textile retailer.",
    status: "published",
    order: 12,
    categories: ["E-commerce", "Campaign Design"],
    pillar: "shopify-commerce",
    projectType: "client",
    about: [
      "Satrang is an apparel and textile retailer. The work covers campaign banners and product photography direction for its seasonal collections and online storefront.",
    ],
    details: [
      { label: "Project type", value: "Client project" },
      { label: "Discipline", value: "Web design, E-commerce experience, Campaign design" },
    ],
    cover: { src: "/work/satrang/banner.jpg", alt: "Satrang e-commerce web design, seasonal campaign banner", width: 1963, height: 2000 },
    hero: { src: "/work/satrang/banner.jpg", alt: "Satrang e-commerce web design, seasonal campaign banner", width: 1963, height: 2000 },
    blocks: [
      { type: "media", layout: "full", image: { src: "/work/satrang/product-winter.jpg", alt: "Satrang product photography, Winter collection", width: 1783, height: 2000 } },
      { type: "mediaPair", ratio: "50-50", images: [{ src: "/work/satrang/product-summer.jpg", alt: "Satrang product photography, Summer Lawn collection", width: 1783, height: 2000 }, { src: "/work/satrang/wordmark.png", alt: "Satrang wordmark", width: 2000, height: 321, fit: "contain" }] },
    ],
    seo: {
      title: "Satrang: E-commerce web design",
      description: "E-commerce web design for Satrang, an apparel and textile retailer.",
      ogImage: "/work/satrang/banner.jpg",
    },
  },
  {
    slug: "imagyn-reviews",
    title: "Imagyn Reviews",
    summary: "Our own AI-powered product for moderating and responding to customer reviews.",
    status: "published",
    order: 13,
    categories: ["Product Design", "AI"],
    pillar: "ai-digital-products",
    projectType: "client",
    about: [
      "Imagyn Reviews is the studio's own product: an AI-powered workspace for moderating, approving and responding to customer reviews, designed and built end to end by Imagyn.",
    ],
    details: [
      { label: "Project type", value: "Imagyn's own product" },
      { label: "Discipline", value: "Product design, AI integration, Build" },
    ],
    cover: { src: "/reviews/dashboard.jpg", alt: "Imagyn Reviews, product dashboard", width: 2000, height: 1125 },
    hero: { src: "/reviews/dashboard.jpg", alt: "Imagyn Reviews, product dashboard", width: 2000, height: 1125 },
    blocks: [

    ],
    seo: {
      title: "Imagyn Reviews: AI product design & build",
      description: "Our own AI-powered product for moderating and responding to customer reviews.",
      ogImage: "/reviews/dashboard.jpg",
    },
  },
  {
    slug: "insignia",
    title: "Insignia",
    kicker: "Self-initiated, unofficial rebranding concept",
    summary: "A new expression of retail identity, drawn in navy and carried from packaging to the storefront.",
    status: "published",
    order: 14,
    categories: ["Brand Identity", "Packaging", "Retail & Signage"],
    pillar: "branding-design",
    projectType: "self-initiated",
    disclaimer: INSIGNIA_DISCLAIMER,
    about: [
      "An independent rebranding exploration for Insignia, bringing geometric precision and understated sophistication into a cohesive visual identity.",
      "A distinctive symbol, a restrained navy-and-white palette and one consistent design language extend across packaging, printed materials and retail environments.",
    ],
    // The kicker and tags already carry project type and discipline; repeating them as rows only lengthens the opening.
    details: [],
    cover: {
      src: "/work/insignia/shopping-bags.jpg",
      alt: "Insignia rebranding concept: white and navy shopping bags carrying the geometric mark, on display blocks",
      width: 2560,
      height: 1877,
      focal: "50% 42%",
    },
    hero: {
      src: "/work/insignia/shopping-bags.jpg",
      alt: "Insignia rebranding concept: white and navy shopping bags carrying the geometric mark, on display blocks",
      width: 2560,
      height: 1877,
      focal: "50% 42%",
    },
    presentation: "editorial",
    theme: "light",
    flow: "stages",
    heroLayout: "cinematic",
    blocks: [
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "statement",
            text: "A geometric mark, drawn once,",
            muted: "and carried into every surface it touches.",
          },
        ],
      },
      {
        // Navy stage, so the chapter marker sits on the brand's own ground before the mark itself appears.
        type: "stage",
        background: "#192853",
        ink: "light",
        spacing: "tight",
        blocks: [
          {
            type: "chapter",
            index: "01",
            title: "Identity",
            note: "A diamond within a square, repeated at every scale the mark appears at.",
          },
        ],
      },
      {
        // The logo plate's own background is this same navy, so the bleed image dissolves into the band
        // instead of reading as a boxed picture (the Garnier stand.jpg technique).
        type: "stage",
        background: "#192853",
        ink: "light",
        spacing: "none",
        blocks: [
          {
            type: "media",
            layout: "bleed",
            image: {
              src: "/work/insignia/mark.jpg",
              alt: "The Insignia mark: a diamond within a square, in navy on white",
              width: 2084,
              height: 2084,
            },
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "chapter",
            index: "02",
            title: "Retail",
            note: "The mark and wordmark share one fascia panel at the entrance.",
          },
          {
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/insignia/storefront-white.jpg",
              alt: "Insignia storefront signage: the mark and wordmark on a white fascia panel above a glazed entrance",
              width: 2560,
              height: 1707,
            },
          },
        ],
      },
      {
        // A soft neutral, so the navy box and the printed cards sit on quiet ground rather than white or black.
        type: "stage",
        background: "#f1f0ec",
        ink: "dark",
        blocks: [
          {
            type: "chapter",
            index: "03",
            title: "Packaging",
            note: "Navy and white repeat from the box to the cards packed inside it.",
          },
          {
            type: "mediaPair",
            ratio: "60-40",
            frame: "square",
            align: "end",
            images: [
              {
                src: "/work/insignia/shoe-box.jpg",
                alt: "Insignia navy shoe box with the mark centred on the lid",
                width: 2560,
                height: 1646,
              },
              {
                src: "/work/insignia/cards.jpg",
                alt: "Insignia printed brand cards in navy and grey, reading Im feeling new",
                width: 2000,
                height: 1334,
              },
            ],
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "feature",
            side: "left",
            frame: "square",
            image: {
              src: "/work/insignia/thank-you-card.jpg",
              alt: "Insignia thank-you insert, reading Thank you for shopping in gold foil, inside a folded card",
              width: 1536,
              height: 1024,
            },
            heading: "A quieter note inside the bag.",
            body: "A folded insert, placed with the purchase — the one place the system allows itself a second, warmer colour.",
          },
        ],
      },
      {
        // Near-black, so the monochrome closing capture reads as its own last word rather than sitting on white.
        type: "stage",
        background: "#0b0b0b",
        ink: "light",
        spacing: "none",
        blocks: [
          {
            type: "media",
            layout: "bleed",
            image: {
              src: "/work/insignia/storefront-illuminated.jpg",
              alt: "Insignia storefront signage at night: the illuminated mark on a dark fascia panel",
              width: 2560,
              height: 1707,
            },
          },
        ],
      },
    ],
    relatedSlugs: ["garnier", "pge-smart-tech"],
    seo: {
      title: "Insignia: Self-initiated rebranding concept",
      description:
        "A self-initiated Insignia rebranding concept by Imagyn Studios, applying a navy and white identity system across packaging, retail signage and print. Not affiliated with Insignia.",
      ogImage: "/work/insignia/shopping-bags.jpg",
    },
  },
  {
    slug: "orli",
    title: "Orli",
    kicker: "Self-initiated, unofficial brand identity concept",
    summary: "A fictional fruit-gummy supplement range, with an identity system carried from packaging into retail, digital and print.",
    status: "published",
    order: 15,
    categories: ["Brand Identity", "Packaging", "Campaign Design"],
    pillar: "branding-design",
    projectType: "self-initiated",
    disclaimer: ORLI_DISCLAIMER,
    about: [
      "Orli is a fictional range of fruit-flavoured gummy supplements, developed by Imagyn Studios as a self-initiated concept rather than for a client. Four flowers distinguish the four flavours, and the first leaf is hidden in the wordmark itself.",
      "The brief was to make four bottles easy to tell apart on a crowded shelf: the name visible from a distance, with the nutrient, flavour and gummy count easy to read up close.",
    ],
    // The kicker and tags already carry project type and discipline; repeating them as rows only lengthens the opening.
    details: [],
    cover: {
      src: "/work/orli/01-hero.webp",
      alt: "Orli Vitamin C, Biotin, Zinc and Magnesium bottles on blush steps",
      width: 1774,
      height: 887,
    },
    hero: {
      src: "/work/orli/01-hero.webp",
      alt: "Orli Vitamin C, Biotin, Zinc and Magnesium bottles on blush steps",
      width: 1774,
      height: 887,
    },
    presentation: "editorial",
    theme: "light",
    flow: "stages",
    heroLayout: "cinematic",
    blocks: [
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "feature",
            side: "left",
            frame: "square",
            image: {
              src: "/work/orli/02-sign.webp",
              alt: "The coral Orli wordmark and its leaf-shaped dot on a fluted white wall",
              width: 1536,
              height: 1024,
            },
            heading: "The brief",
            body: "Make four bottles easy to tell apart on a crowded shelf. The name needs to be visible from a distance, while the nutrient, flavour and gummy count need to be easy to read up close.",
          },
        ],
      },
      {
        // The brand's own ivory stock colour, so the colour and monogram studies sit on their native ground rather than white.
        type: "stage",
        background: "#FFFBEE",
        ink: "dark",
        blocks: [
          {
            type: "mediaPair",
            ratio: "50-50",
            frame: "square",
            images: [
              {
                src: "/work/orli/03-colours.webp",
                alt: "Yuzu in gold and orange, peach in pink and red, pear in mint and green, and blackberry in lilac and violet",
                width: 1600,
                height: 1050,
              },
              {
                src: "/work/orli/04-leaf.webp",
                alt: "The leaf above the i repeats four times to form the pear emblem",
                width: 1600,
                height: 900,
              },
            ],
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "chapter",
            index: "01",
            title: "Brand strategy",
            note: "Each flavour gets a colour pair and a different silhouette.",
          },
          {
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/orli/05-system.webp",
              alt: "Identity guide with the wordmark, colour pairings, Liberation Serif headlines and DM Sans labels",
              width: 1620,
              height: 1125,
            },
          },
          {
            type: "text",
            body: "The eight petals of yuzu and the four leaves of pear give shoppers a second way to recognise a favourite, even when they can only see part of a label.",
          },
        ],
      },
      {
        type: "stage",
        background: "#FFFBEE",
        ink: "dark",
        blocks: [
          {
            type: "media",
            layout: "full",
            frame: "square",
            image: {
              src: "/work/orli/06-labels.webp",
              alt: "All four label fronts with the vertical Orli wordmark and cropped flowers",
              width: 1920,
              height: 811,
            },
          },
          {
            type: "mediaPair",
            ratio: "50-50",
            frame: "square",
            images: [
              {
                src: "/work/orli/07-yuzu.webp",
                alt: "Vitamin C beside fresh yuzu and translucent flower-shaped gummies",
                width: 1086,
                height: 1448,
              },
              {
                src: "/work/orli/08-peach.webp",
                alt: "A hand balances the peach Biotin bottle in front of a pink wall",
                width: 1086,
                height: 1448,
              },
            ],
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "chapter",
            index: "02",
            title: "Visual identity",
            note: "Turning the wordmark on its side gives it the full height of the bottle.",
          },
          {
            type: "mediaPair",
            ratio: "50-50",
            frame: "square",
            images: [
              {
                src: "/work/orli/09-pear.webp",
                alt: "Zinc on a limestone plinth with a green pear",
                width: 1086,
                height: 1448,
              },
              {
                src: "/work/orli/10-berry.webp",
                alt: "Blackberry Magnesium bottle and matching carton",
                width: 1086,
                height: 1448,
              },
            ],
          },
          {
            type: "text",
            body: "The nutrient and flavour sit upright beside the wordmark. On the blackberry carton, the flower folds around the corner so the purple petals are visible from the side.",
          },
        ],
      },
      {
        type: "stage",
        background: "#FFFBEE",
        ink: "dark",
        blocks: [
          {
            type: "mediaPair",
            ratio: "50-50",
            frame: "square",
            images: [
              {
                src: "/work/orli/11-webshop.webp",
                alt: "Orli homepage concept featuring all four flavours",
                width: 1740,
                height: 1772,
              },
              {
                src: "/work/orli/12-digital.webp",
                alt: "Tablet homepage and mobile Vitamin C product page",
                width: 1536,
                height: 1024,
              },
            ],
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "chapter",
            index: "03",
            title: "From shelf to screen",
            note: "The shop opens with all four flavours in the same order as the collection photograph.",
          },
          {
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/orli/13-pdp.webp",
              alt: "Blackberry product page with flavour, gummy count and purchase button",
              width: 1740,
              height: 1300,
            },
          },
          {
            type: "text",
            body: "Each product page brings the flavour and gummy count next to the purchase button. On a phone, the bottle comes first.",
          },
        ],
      },
      {
        type: "stage",
        background: "#FFFBEE",
        ink: "dark",
        blocks: [
          {
            type: "mediaPair",
            ratio: "50-50",
            frame: "square",
            images: [
              {
                src: "/work/orli/14-shop.webp",
                alt: "Blush retail counter, wall logo and bottles arranged by colour",
                width: 1536,
                height: 1024,
              },
              {
                src: "/work/orli/15-paper.webp",
                alt: "Letterpress logo cards and botanical stationery",
                width: 1536,
                height: 1024,
              },
            ],
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "chapter",
            index: "04",
            title: "Print and retail",
            note: "Scale changes the role of each flower, from a single bloom on a box to a field of tiny petals on tissue.",
          },
          {
            type: "mediaPair",
            ratio: "60-40",
            frame: "square",
            images: [
              {
                src: "/work/orli/16-print.webp",
                alt: "Four two-colour patterns for printed packaging",
                width: 1620,
                height: 1080,
              },
              {
                src: "/work/orli/17-mail.webp",
                alt: "Lilac mailer, flower-printed tissue and a pair of bottles",
                width: 1536,
                height: 1024,
              },
            ],
          },
          {
            type: "text",
            body: "At the counter, the same colours group the bottles by flavour.",
          },
        ],
      },
      {
        type: "stage",
        background: "#FFFBEE",
        ink: "dark",
        blocks: [
          {
            type: "mediaPair",
            ratio: "50-50",
            frame: "square",
            images: [
              {
                src: "/work/orli/18-motif.webp",
                alt: "A little sunshine: yellow campaign flower against soft mint",
                width: 1080,
                height: 1440,
              },
              {
                src: "/work/orli/19-tote.webp",
                alt: "Canvas bag with the Orli wordmark and a yellow flower",
                width: 1086,
                height: 1448,
              },
            ],
          },
          {
            type: "media",
            layout: "wide",
            frame: "square",
            image: {
              src: "/work/orli/20-street.webp",
              alt: "Two street posters pairing Pick your petal with the yuzu bottle",
              width: 1536,
              height: 1024,
            },
          },
        ],
      },
      {
        type: "stage",
        background: "#ffffff",
        ink: "dark",
        blocks: [
          {
            type: "chapter",
            index: "05",
            title: "Campaign",
            note: "“Pick your petal” invites people to choose a flavour.",
          },
          {
            type: "media",
            layout: "stage",
            frame: "square",
            image: {
              src: "/work/orli/21-stories.webp",
              alt: "Three social stories in pink, green and lilac",
              width: 1600,
              height: 1100,
            },
          },
          {
            type: "text",
            body: "A poster pairs the line with a yuzu close-up. In a phone story, a single flower can carry the opening frame.",
          },
        ],
      },
      {
        // The closing plate's own background is this same ivory, so the bleed image dissolves into the band
        // instead of reading as a boxed picture (the Garnier stand.jpg technique).
        type: "stage",
        background: "#FFFBEE",
        ink: "dark",
        spacing: "none",
        blocks: [
          {
            type: "media",
            layout: "bleed",
            image: {
              src: "/work/orli/22-closing.webp",
              alt: "The navy Orli wordmark framed by four blooms",
              width: 1800,
              height: 880,
            },
          },
        ],
      },
    ],
    relatedSlugs: ["insignia", "garnier"],
    seo: {
      title: "Orli: Self-initiated brand identity concept",
      description:
        "A self-initiated Orli brand identity concept by Imagyn Studios: a botanical system for a fictional fruit-gummy supplement range, across packaging, retail, digital and print.",
      ogImage: "/work/orli/01-hero.webp",
    },
  },
];
