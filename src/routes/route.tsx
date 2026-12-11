import type { ComponentType } from "react";
import { Home } from "../components/Home";

export interface RouteConfig {
  name: string;
  path: string;
  component: ComponentType;
}

export const route: RouteConfig[] = [
  { name: "Home", path: "/", component: Home },
];
