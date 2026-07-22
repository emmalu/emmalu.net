import { defineConfig } from "tinacms";

export default defineConfig({
  branch: "main",
  // From tina.io after connecting your GitHub repo
  clientId: process.env.VITE_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  schema: {
    collections: [
      {
        name: "post",
        label: "Blog Posts",
        path: "content/posts",
        format: "md",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "date",
            label: "Published Date",
            ui: {
              dateFormat: "YYYY-MM-DD",
            },
          },
          {
            type: "string",
            name: "author",
            label: "Author",
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
      },
    ],
  },
});
