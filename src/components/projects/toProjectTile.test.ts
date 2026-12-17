import { describe, expect, it } from "vitest";
import { CASE_STUDIES, getCaseStudy, getFeatureImage } from "@/content/projects";
import { PROJECTS_LABELS } from "@/content/projects/labels";
import { toProjectTile } from "./toProjectTile";

describe("toProjectTile", () => {
  it("adds the status to the meta line when the work is not a finished, published site", () => {
    expect(toProjectTile(getCaseStudy("rexia")!, "en").meta).toContain(
      PROJECTS_LABELS.en.status["ongoing-confidential"]
    );
  });

  it("keeps the plain role for live or status-less cases", () => {
    const live = getCaseStudy("consultora-prisma")!;
    expect(toProjectTile(live, "es").meta).toBe(live.es.meta.role);
    for (const slug of ["start-university", "vivero-yvyra", "ortopedia-para-ti", "bienestar-senior"]) {
      const plain = getCaseStudy(slug)!;
      expect(toProjectTile(plain, "es").meta).toBe(plain.es.meta.role);
    }
  });

  it("shows real work on every tile: the case's feature image, with its alt text per locale", () => {
    for (const study of CASE_STUDIES) {
      const feature = getFeatureImage(study)!;
      expect(toProjectTile(study, "es").image, study.slug).toEqual({ src: feature.src, alt: feature.alt.es });
      expect(toProjectTile(study, "en").image?.alt).toBe(feature.alt.en);
      expect(toProjectTile(study, "es").image?.src).not.toBe(study.cover.src);
    }
  });
});
