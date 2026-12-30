import { Link, Route, Routes } from "react-router";
import { HomePage } from "@/pages/HomePage";

import { Suspense } from "react";

import { useTheme } from "./providers/ThemeProvider/useTheme";
import { ArticlesPage } from "@/pages/ArticlesPage";
import { AppRouter } from "./providers/router/AppRouter";
import { routeConfig } from "@/shared/config/routeConfig/routeConfig";

interface AppProps {
  classNames?: string;
}

export const App = ({ classNames }: AppProps) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={[`app`, `${theme}`, classNames].filter(Boolean).join(" ")}>
      App
      <header>
        {routeConfig.map((route) => (
          <Link to={route.path}>{route.name}</Link>
        ))}
        <button onClick={() => toggleTheme()}>toggleTheme</button>
      </header>
      <AppRouter />
    </div>
  );
};
