export function createFooter(): HTMLElement {
  const footer = document.createElement("footer");
  footer.className =
    "flex items-center justify-center gap-3 p-4 text-sm text-gray-700";

  const logo = document.createElement("img");
  logo.src = "/favicon.svg";
  logo.alt = "";
  logo.className = "w-8 h-8";

  const link = document.createElement("a");
  link.href = "/";
  link.textContent = "emmalu.net";
  link.className = "text-gray-700";

  footer.append(link, logo, `© ${new Date().getFullYear()}`);
  return footer;
}
