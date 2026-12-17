import type { ServiceRouteKey } from "@/content/services/nav";
import type { Locale } from "@/i18n/routes";

/** Long-form content is data, not Markdown: the layout decides how each block looks. */
export type CaseBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

/** Fixed section order of a case study. Headings live in `labels.ts`. */
export const CASE_SECTION_IDS = [
  "context",
  "challenge",
  "goals",
  "role",
  "constraints",
  "process",
  "decisions",
  "solution",
  "tools",
  "delivered",
] as const;
export type CaseSectionId = (typeof CASE_SECTION_IDS)[number];
/** Sections a case may omit; when present they must exist in both locales. */
export const OPTIONAL_SECTION_IDS = ["goals"] as const;
export type OptionalSectionId = (typeof OPTIONAL_SECTION_IDS)[number];
export type CaseSections = Record<Exclude<CaseSectionId, OptionalSectionId>, CaseBlock[]> &
  Partial<Record<OptionalSectionId, CaseBlock[]>>;

/**
 * Where the work stands. Only set it when the case needs to be explicit about it:
 * proposals and work in progress must never read as shipped.
 */
export type CaseStatus =
  | "live"
  | "design-proposal"
  | "in-development"
  | "in-progress"
  | "ongoing-confidential";

export type GalleryImage = CaseImage & { alt: Record<Locale, string> };

export type CaseImage = { src: string; width: number; height: number };

/** Only facts the approved copy states. Each field is shown in the sidebar when set. */
export type CaseMeta = {
  role: string;
  years?: string;
  since?: string;
  market?: string;
  location?: string;
  platform?: string;
  kind?: string;
  service?: string;
};

export type CaseLink = {
  label: string;
  href: string;
  /** Short caveat shown under the link. */
  note?: string;
};

export type CaseCopy = {
  cardTitle: string;
  cardSummary: string;
  /** Without the " | Francisco Sixto" suffix (added by the title template). */
  seoTitle: string;
  seoDescription: string;
  h1: string;
  /** Describes the generated typographic cover; it must never read as a screenshot. */
  coverAlt: string;
  logoAlt?: string;
  meta: CaseMeta;
  links?: CaseLink[];
  sections: CaseSections;
};

export type CaseStudy = {
  slug: string;
  /**
   * Generated typographic cover (1600x900, `/projects/covers/<slug>.webp`, built by
   * `scripts/build-case-covers.mjs`). Used for social previews and structured data;
   * listings and the case header show the feature image instead. Never a screenshot.
   */
  cover: CaseImage;
  logo?: CaseImage;
  /** Service route the case supports, or "about" when there is none. */
  relatedService: ServiceRouteKey | "about";
  secondaryService?: ServiceRouteKey;
  status?: CaseStatus;
  /**
   * Real project images; device mockups are allowed only when they frame real screenshots of the published site. Shown inside the case page under "Gallery".
   * To add one: drop the file in `public/projects/`, append `{ src, width, height, alt: { es, en } }`.
   */
  gallery?: GalleryImage[];
  /**
   * Real-work image (landscape, 16:9 at best) for listing tiles and the case header.
   * Set it only when no gallery piece works as one, e.g. a board composed from the case's own
   * portrait pieces; otherwise the first gallery image is used and the gallery starts after it.
   */
  feature?: GalleryImage;
  /** Slugs of other cases to link as "related projects". */
  relatedCases?: string[];
} & Record<Locale, CaseCopy>;
