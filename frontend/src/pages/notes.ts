import { renderMarkdown } from "../markdown";
import { navigate } from "../router";

const modules = import.meta.glob<string>("../content/posts/*.md", {
  query: "?raw",
  import: "default",
});

interface Post {
  title: string;
  date: string;
  subject: string;
  slug: string;
}

function parseFrontmatter(content: string): Record<string, string> | null {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;

  const frontmatter: Record<string, string> = {};
  match[1].split("\n").forEach((line) => {
    const colonIndex = line.indexOf(":");
    if (colonIndex > -1) {
      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();
      frontmatter[key] = value;
    }
  });
  return frontmatter;
}

function createLink(path: string, text: string): HTMLAnchorElement {
  const link = document.createElement("a");
  link.href = path;
  link.textContent = text;
  link.addEventListener("click", (e) => {
    // Let the browser handle open-in-new-tab clicks
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(path);
  });
  return link;
}

function createMeta(date: string, subject: string): HTMLElement {
  const meta = document.createElement("p");
  meta.className = "text-sm text-gray-600 my-2";

  const strong = document.createElement("strong");
  strong.textContent = date;
  meta.append(strong);

  const tags = subject
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  if (tags.length > 0) meta.append(" about");
  for (const tag of tags) {
    const code = document.createElement("code");
    code.textContent = tag;
    meta.append(" ", code);
  }
  return meta;
}

export async function Notes(): Promise<HTMLElement> {
  const container = document.createElement("div");
  container.className = "page";

  const heading = document.createElement("h1");
  heading.textContent = "Notes";
  container.appendChild(heading);

  try {
    const posts: Post[] = [];
    for (const [path, loadModule] of Object.entries(modules)) {
      const content = await loadModule();
      const slug = path.split("/").pop()?.replace(".md", "") || "";
      const fm = parseFrontmatter(content);

      if (fm) {
        posts.push({
          title: fm.title || slug,
          date: fm.date || "",
          subject: fm.subject || "",
          slug,
        });
      }
    }

    posts.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );

    if (posts.length === 0) {
      const p = document.createElement("p");
      p.textContent = "No notes yet. Check back soon!";
      container.appendChild(p);
    } else {
      posts.forEach((post) => {
        const postDiv = document.createElement("div");
        postDiv.className =
          "relative p-6 bg-white rounded-xl shadow-sm mb-4 hover:shadow-lg transition-shadow";

        const title = document.createElement("h3");
        title.className = "mt-0";
        const link = createLink(`/notes/${post.slug}`, post.title);
        // Stretches the link over the whole card
        link.className = "after:absolute after:inset-0";
        title.appendChild(link);

        postDiv.appendChild(title);
        postDiv.appendChild(createMeta(post.date, post.subject));
        container.appendChild(postDiv);
      });
    }
  } catch {
    const p = document.createElement("p");
    p.textContent = "Error loading notes";
    container.appendChild(p);
  }

  return container;
}

export async function Note(path: string): Promise<HTMLElement> {
  const container = document.createElement("div");
  container.className = "page";
  container.appendChild(createLink("/notes", "← All notes"));

  const heading = document.createElement("h1");
  container.appendChild(heading);

  const slug = path.slice("/notes/".length);
  const loadModule = modules[`../content/posts/${slug}.md`];
  if (!loadModule) {
    heading.textContent = "Note not found";
    return container;
  }

  try {
    const content = await loadModule();
    const fm = parseFrontmatter(content);
    heading.textContent = fm?.title || slug;

    if (fm) {
      container.appendChild(createMeta(fm.date || "", fm.subject || ""));
    }

    // Drop the frontmatter and the leading "# Title", shown above
    const markdown = content
      .replace(/^---\n[\s\S]*?\n---/, "")
      .replace(/^\s*# .*/, "");
    const body = document.createElement("div");
    body.innerHTML = renderMarkdown(markdown);
    container.appendChild(body);
  } catch {
    heading.textContent = "Error loading note";
  }

  return container;
}
