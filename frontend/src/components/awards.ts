import type { Award } from "../content/awards";

function createAward({ title, org, year, link }: Award): HTMLElement {
  const item = document.createElement("li");
  item.className = "m-0 border-l-2 border-[#fde08a] pl-4";

  const name = document.createElement("h3");
  name.className = "m-0 text-base";
  name.textContent = title;

  const source = document.createElement(link ? "a" : "span");
  if (source instanceof HTMLAnchorElement && link) {
    source.href = link;
    source.target = "_blank";
    source.className = "underline decoration-1 underline-offset-4";
  }
  source.textContent = org;

  item.append(name, source, `, ${year}`);
  return item;
}

export function createAwards(title: string, awards: Award[]): HTMLElement {
  const section = document.createElement("section");

  const heading = document.createElement("h2");
  heading.textContent = title;

  const list = document.createElement("ul");
  list.className =
    "m-0 grid list-none gap-6 p-0 sm:grid-cols-2 md:pl-[3.125rem]";
  list.append(...awards.map(createAward));

  section.append(heading, list);
  return section;
}
