// Case studies: structured, typed, server-only content (es + en per case).
import type { Locale } from "@/i18n/routes";
import { apexAmerica } from "./apexAmerica";
import { autocityGrupoTagle } from "./autocityGrupoTagle";
import { businessADay } from "./businessADay";
import { bienestarSenior } from "./bienestarSenior";
import { consultoraPrisma } from "./consultoraPrisma";
import { deepCreekSolutions } from "./deepCreekSolutions";
import { ortopediaParaTi } from "./ortopediaParaTi";
import { rexia } from "./rexia";
import { viveroYvyra } from "./viveroYvyra";
import { officinaArtis } from "./officinaArtis";
import { sixtoVanGarret } from "./sixtoVanGarret";
import { startUniversity } from "./startUniversity";
import { sixtickers } from "./sixtickers";
import { cartelRoyalEnfield } from "./cartelRoyalEnfield";
import { tapaNovelaZapatosCocodrilo } from "./tapaNovelaZapatosCocodrilo";
import type { CaseCopy, CaseStudy, GalleryImage } from "./types";

/** Display order of the projects list. */
export const CASE_STUDIES: readonly CaseStudy[] = [
  sixtickers,
  rexia,
  businessADay,
  apexAmerica,
  startUniversity,
  autocityGrupoTagle,
  deepCreekSolutions,
  cartelRoyalEnfield,
  viveroYvyra,
  bienestarSenior,
  ortopediaParaTi,
  consultoraPrisma,
  sixtoVanGarret,
  officinaArtis,
  tapaNovelaZapatosCocodrilo,
];

/** The real-work image that represents a case: its own feature, or the first gallery piece. */
export function getFeatureImage(study: CaseStudy): GalleryImage | null {
  return study.feature ?? study.gallery?.[0] ?? null;
}

/** Gallery pieces left to show below the case, without the one already used as its feature. */
export function getGalleryAfterFeature(study: CaseStudy): GalleryImage[] {
  const gallery = study.gallery ?? [];
  return study.feature ? gallery : gallery.slice(1);
}

export function getCaseSlugs(): string[] {
  return CASE_STUDIES.map((study) => study.slug);
}

export function getCaseStudy(slug: string): CaseStudy | null {
  return CASE_STUDIES.find((study) => study.slug === slug) ?? null;
}

export function getCaseCopy(slug: string, locale: Locale): CaseCopy | null {
  return getCaseStudy(slug)?.[locale] ?? null;
}

/** Titles and slugs of the cases a study points to, ready to render as links. */
export function getRelatedCases(slug: string, locale: Locale): { slug: string; title: string }[] {
  const study = getCaseStudy(slug);
  return (study?.relatedCases ?? []).flatMap((related) => {
    const copy = getCaseCopy(related, locale);
    return copy ? [{ slug: related, title: copy.cardTitle }] : [];
  });
}

export type { CaseBlock, CaseCopy, CaseStudy, GalleryImage } from "./types";
