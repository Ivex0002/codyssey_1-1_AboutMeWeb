import type { ComponentType } from "react";
import { Home } from "../components/Home";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";

export interface RouteConfig {
  name: string;
  path: string;
  component: ComponentType;
}

export const routes: RouteConfig[] = [
  { name: "Home", path: "/", component: Home },
  { name: "About", path: "/about", component: About },
  { name: "Contact", path: "/contact", component: Contact },
  { name: "Hero", path: "/hero", component: Hero },
  { name: "Projects", path: "/projects", component: Projects },
  { name: "Skills", path: "/skills", component: Skills },
];
