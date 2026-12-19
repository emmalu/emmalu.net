import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { createFooter } from "./components/footer";
import { navigate } from "./router";
import "./styles/app.css";

export function createApp(): HTMLElement {
  const container = document.createElement("div");
  container.className = "flex h-dvh";

  const nav = document.createElement("nav");
  nav.className =
    "flex flex-col gap-4 p-8 bg-blue-gray border-r border-gray-300 w-fit items-center max-md:pointer-events-none max-md:fixed max-md:inset-x-0 max-md:bottom-4 max-md:z-10 max-md:w-full max-md:flex-row max-md:justify-center max-md:gap-2 max-md:border-0 max-md:bg-transparent max-md:p-0";

  const navItems = [
    { icon: "house", path: "/", label: "Home" },
    { icon: "info-circle", path: "/about", label: "About" },
    { icon: "briefcase", path: "/portfolio", label: "Portfolio" },
    { icon: "pencil", path: "/notes", label: "Notes" },
  ];

  navItems.forEach(({ icon, path }) => {
    const btn = document.createElement("button");
    btn.className =
      "w-14 h-14 max-md:pointer-events-auto max-md:h-11 max-md:w-11 max-md:shadow-lg rounded-full bg-white text-[#666] shadow-sm hover:bg-[#2f5d5d] hover:text-white hover:shadow-md aria-[current=page]:bg-[#2f5d5d] aria-[current=page]:text-white aria-[current=page]:shadow-md flex items-center justify-center transition-all";
    btn.dataset.path = path;
    btn.setAttribute("aria-label", path === "/" ? "Home" : path.slice(1));
    btn.innerHTML = `<wa-icon name="${icon}" size="lg"></wa-icon>`;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      navigate(path);
    });
    nav.appendChild(btn);
  });

  const externalItems = [
    {
      icon: "github",
      family: "brands",
      href: "https://github.com/emmalu",
      label: "GitHub",
    },
    {
      icon: "linkedin-in",
      family: "brands",
      href: "https://linkedin.com/in/elpaz",
      label: "LinkedIn",
    },
  ];

  externalItems.forEach(({ icon, family, href, label }) => {
    const btn = document.createElement("a");
    btn.className =
      "w-14 h-14 max-md:pointer-events-auto max-md:h-11 max-md:w-11 max-md:shadow-lg rounded-full bg-[#fde08a] shadow-sm hover:bg-[#f9cf5f] hover:shadow-md flex items-center justify-center transition-all";
    btn.href = href;
    btn.target = "_blank";
    btn.setAttribute("aria-label", label);
    btn.innerHTML = `<wa-icon name="${icon}" family="${family}" size="lg" style="color: #000;"></wa-icon>`;
    nav.appendChild(btn);
  });

  container.appendChild(nav);

  const main = document.createElement("div");
  main.className = "flex flex-1 flex-col overflow-auto max-md:pb-20";

  const routerView = document.createElement("div");
  routerView.id = "router-view";
  routerView.className = "flex-grow p-8 w-full";
  main.append(routerView, createFooter());
  container.appendChild(main);

  return container;
}
