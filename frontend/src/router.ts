import { createRouter } from "@geajs/core";
import Home from "./components/Home";
import About from "./components/About";
import Blog from "./components/Blog";

export const router = createRouter({
  "/": Home,
  "/about": About,
  "/blog": Blog,
} as const);
