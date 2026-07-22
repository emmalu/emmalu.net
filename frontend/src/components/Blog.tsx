import { Component } from "@geajs/core";
import "@shoelace-style/shoelace/dist/components/card/card.js";

interface Post {
  title: string;
  date: string;
  author: string;
  slug: string;
}

export default class Blog extends Component {
  posts: Post[] = [];

  created() {
    this.loadPosts();
  }

  private loadPosts() {
    // Dynamically load all markdown files from content/posts
    const modules = import.meta.glob<string>("../../content/posts/*.md", {
      query: "?raw",
      import: "default",
    });

    const posts: Post[] = [];
    for (const [path, module] of Object.entries(modules)) {
      const slug = path.split("/").pop()?.replace(".md", "") || "";
      const content = module;

      // Parse frontmatter
      const frontmatterMatch = content.match(
        /^---\n([\s\S]*?)\n---/
      );
      if (frontmatterMatch) {
        const frontmatter = frontmatterMatch[1];
        const titleMatch = frontmatter.match(/title:\s*(.+)/);
        const dateMatch = frontmatter.match(/date:\s*(.+)/);
        const authorMatch = frontmatter.match(/author:\s*(.+)/);

        posts.push({
          title: titleMatch?.[1]?.trim() || slug,
          date: dateMatch?.[1]?.trim() || "",
          author: authorMatch?.[1]?.trim() || "",
          slug,
        });
      }
    }

    this.posts = posts.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  template() {
    return (
      <div>
        <h1>Blog</h1>
        {this.posts.length === 0 ? (
          <p>No posts yet. Check back soon!</p>
        ) : (
          <div>
            {this.posts.map((post) => (
              <sl-card style="margin-bottom: 1rem;">
                <h3>{post.title}</h3>
                <p style="margin: 0.5rem 0; color: #666;">
                  {post.date} by {post.author}
                </p>
              </sl-card>
            ))}
          </div>
        )}
      </div>
    );
  }
}
