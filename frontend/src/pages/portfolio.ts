import "@awesome.me/webawesome/dist/components/card/card.js";
import { type Project, projects } from "../content/projects";

function createCard(project: Project): HTMLElement {
  const card = document.createElement("wa-card");
  card.className = "relative transition-shadow hover:shadow-lg";

  const image = document.createElement("img");
  image.slot = "media";
  image.src = `/images/portfolio/${project.image}`;
  image.alt = `Screenshot of ${project.name}`;
  image.className = "aspect-video w-full object-cover object-top";

  const title = document.createElement("h2");
  title.className = "mt-0 mb-2 text-xl";
  const link = document.createElement("a");
  link.href = project.link;
  link.target = "_blank";
  // Stretches the link over the whole card
  link.className = "after:absolute after:inset-0";
  link.textContent = project.name;
  title.append(link);

  const desc = document.createElement("p");
  desc.className = "mb-2";
  desc.textContent = project.desc;

  const meta = document.createElement("p");
  meta.className = "mb-2 text-sm text-gray-600";
  meta.textContent = `${project.org}, ${project.year}`;

  const tools = document.createElement("p");
  tools.className = "mb-0 text-sm";
  for (const tool of project.tools) {
    const code = document.createElement("code");
    code.className = "mb-1 inline-block";
    code.textContent = tool;
    tools.append(code, " ");
  }

  card.append(image, title, desc, meta, tools);
  return card;
}

export function Portfolio(): HTMLElement {
  const container = document.createElement("div");
  container.className = "page";

  const heading = document.createElement("h1");
  heading.textContent = "Portfolio";
  container.append(heading);

  const grid = document.createElement("div");
  grid.className =
    "grid gap-6 grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))]";
  grid.append(...projects.map(createCard));
  container.append(grid);

  return container;
}
