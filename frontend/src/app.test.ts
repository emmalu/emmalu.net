import { existsSync, readFileSync } from "node:fs";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { awards, certifications } from "./content/awards";
import { experience } from "./content/experience";
import { projects } from "./content/projects";
import { navigate } from "./router";

const view = () => document.querySelector("#router-view") as HTMLElement;
const heading = () => view().querySelector("h1")?.textContent;
const selected = () =>
  [...document.querySelectorAll<HTMLElement>("nav [aria-current=page]")].map(
    (button) => button.dataset.path,
  );
const menuButton = (path: string) =>
  document.querySelector(`nav [data-path="${path}"]`) as HTMLElement;

beforeAll(async () => {
  // Serve the real files in public/, as the live site does
  vi.stubGlobal("fetch", async (path: string) => {
    const file = `public${path}`;
    return existsSync(file)
      ? new Response(readFileSync(file, "utf8"))
      : new Response(null, { status: 404 });
  });
  document.body.innerHTML = '<div id="app"></div>';
  await import("./main");
});

describe("pages", () => {
  it("opens on the home page", async () => {
    await vi.waitFor(() => expect(heading()).toBe("Hi, I'm Emma"));
    expect(selected()).toEqual(["/"]);
  });

  it("shows every section of the about page", async () => {
    menuButton("/about").click();
    await vi.waitFor(() => expect(heading()).toBe("Since the beginning"));
    expect(selected()).toEqual(["/about"]);
    expect(view().querySelectorAll("wa-timeline-item")).toHaveLength(
      experience.length,
    );
    for (const { title } of [...awards, ...certifications]) {
      expect(view().textContent).toContain(title);
    }
    expect(view().textContent).toContain("Media");
  });

  it("shows a linked card for every project", async () => {
    menuButton("/portfolio").click();
    await vi.waitFor(() => expect(heading()).toBe("Portfolio"));
    const links = [...view().querySelectorAll("wa-card a")];
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      projects.map((project) => project.link),
    );
  });

  it("goes back with the browser's back button", async () => {
    navigate("/about");
    await vi.waitFor(() => expect(heading()).toBe("Since the beginning"));
    // happy-dom has no real history, so change the address and send the event
    window.history.replaceState(null, "", "/portfolio");
    window.dispatchEvent(new PopStateEvent("popstate"));
    await vi.waitFor(() => expect(heading()).toBe("Portfolio"));
  });
});

describe("notes", () => {
  it("opens a note from the list and keeps Notes selected", async () => {
    menuButton("/notes").click();
    await vi.waitFor(() => expect(heading()).toBe("Notes"));

    const link = view().querySelector(
      'a[href="/notes/hello-world"]',
    ) as HTMLElement;
    link.click();
    await vi.waitFor(() => expect(heading()).toBe("Hello World"));
    expect(window.location.pathname).toBe("/notes/hello-world");
    expect(selected()).toEqual(["/notes"]);
    // The frontmatter is not shown as text
    expect(view().textContent).not.toContain("subject:");
  });

  it("says so when a note does not exist", async () => {
    navigate("/notes/missing");
    await vi.waitFor(() => expect(heading()).toBe("Note not found"));
  });
});

describe("content", () => {
  const notes = import.meta.glob<string>("./content/posts/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  });

  // Without these, a note is missing from the list or sorted wrongly
  it.each(Object.entries(notes))("%s has a title and date", (_path, note) => {
    const header = note.match(/^---\n([\s\S]*?)\n---/)?.[1];
    expect(header).toMatch(/^title: \S/m);
    expect(header).toMatch(/^date: \d{4}-\d{2}-\d{2}$/m);
  });

  it.each(projects)("$name has its image", ({ image }) => {
    expect(existsSync(`public/images/portfolio/${image}`)).toBe(true);
  });
});
