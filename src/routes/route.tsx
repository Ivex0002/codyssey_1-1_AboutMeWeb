import type { ComponentType } from "react";
import { About } from "../components/About";
import { Hero } from "../components/Hero";
import { Skills } from "../components/Skills";
import { Projects } from "../components/projects/Projects";

export interface RouteConfig {
  name: string;
  path: string;
  component: ComponentType;
}

export const routes: RouteConfig[] = [
  { name: "Hero", path: "/", component: Hero },
  { name: "About", path: "/about", component: About },
  { name: "Skills", path: "/skills", component: Skills },
  { name: "Projects", path: "/projects", component: Projects },
];
