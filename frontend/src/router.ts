import { createRouter } from "@geajs/core";
import Home from "./components/Home";
import About from "./components/About";

export const router = createRouter({
  "/": Home,
  "/about": About,
} as const);
