import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/timeline/timeline.js";
import { type Experience, experience } from "../content/experience";

function createItem({ title, org, link, start, end }: Experience): HTMLElement {
  const item = document.createElement("wa-timeline-item");
  const isCurrent = start && !end;
  if (isCurrent) item.className = "current";

  const icon = document.createElement("wa-icon");
  icon.slot = "icon";
  icon.name = start ? "briefcase" : "graduation-cap";

  const years = document.createElement("strong");
  years.slot = "opposite";
  if (start) {
    years.textContent = end ? `${start}–${end}` : `Since ${start}`;
  }

  const heading = document.createElement("h3");
  heading.className = "m-0 text-base";

  const orgLink = document.createElement("a");
  orgLink.href = link;
  orgLink.target = "_blank";
  orgLink.className = `block underline decoration-1 underline-offset-4 ${isCurrent ? "font-bold" : "font-normal"}`;
  orgLink.textContent = org;
  heading.append(title, orgLink);

  item.append(icon, years, heading);
  return item;
}

export function createTimeline(): HTMLElement {
  const section = document.createElement("section");

  const heading = document.createElement("h2");
  heading.textContent = "Work & Education";

  const timeline = document.createElement("wa-timeline");
  timeline.label = "Work and education";
  // Lines the dates up with the bullet text above
  timeline.className = "md:pl-[3.125rem]";
  timeline.append(...experience.map(createItem));

  section.append(heading, timeline);
  return section;
}
