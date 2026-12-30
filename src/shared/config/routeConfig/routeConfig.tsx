import { ArticlesPage } from "@/pages/ArticlesPage";
import { HomePage } from "@/pages/HomePage";
import { ReactNode } from "react";

type RouteConfigNames = "Home" | "Articles";

export const routePaths = {
  home: "/",
  articles: "/articles",
} as const;

export type RoutePathsType = (typeof routePaths)[keyof typeof routePaths];

export interface RouteConfigElement {
  name: RouteConfigNames;
  path: RoutePathsType;
  element: ReactNode;
}

export const routeConfig: RouteConfigElement[] = [
  {
    name: "Home",
    path: routePaths.home,
    element: <HomePage />,
  },
  {
    name: "Articles",
    path: routePaths.articles,
    element: <ArticlesPage />,
  },
];
