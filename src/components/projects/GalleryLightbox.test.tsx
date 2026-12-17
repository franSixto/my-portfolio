// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import GalleryLightbox from "./GalleryLightbox";

const images = ["Lead", "Two", "Three", "Four", "Five"].map((alt, i) => ({
  src: `/img/${i}.png`,
  width: 800,
  height: 600,
  alt,
}));

const labels = { enlarge: "Enlarge", close: "Close", previous: "Previous", next: "Next" };

beforeAll(() => {
  // jsdom has no <dialog> modal support.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});

afterEach(cleanup);

const setup = () =>
  render(<GalleryLightbox heading="Gallery" countLabel="5 pieces" images={images} labels={labels} />);

describe("GalleryLightbox", () => {
  it("renders the heading, count, lead and captioned figures", () => {
    setup();
    expect(screen.getByRole("heading", { name: "Gallery" })).toBeTruthy();
    expect(screen.getByText("5 pieces")).toBeTruthy();
    const figures = document.querySelectorAll("section > div figure, section > ul figure");
    expect(figures).toHaveLength(5);
    for (const alt of ["Lead", "Two", "Five"]) {
      expect(screen.getByRole("button", { name: `Enlarge: ${alt}` })).toBeTruthy();
    }
    expect(document.querySelectorAll("figcaption")).toHaveLength(5);
  });

  it("opens, navigates with ArrowRight and closes with Escape", () => {
    setup();
    const trigger = screen.getByRole("button", { name: "Enlarge: Lead" });
    fireEvent.click(trigger);
    const dialog = document.querySelector("dialog") as HTMLDialogElement;
    expect(dialog.hasAttribute("open")).toBe(true);
    expect(within(dialog).getByText("Lead", { selector: "figcaption" })).toBeTruthy();

    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(within(dialog).getByText("Two", { selector: "figcaption" })).toBeTruthy();

    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(dialog.hasAttribute("open")).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });
});
