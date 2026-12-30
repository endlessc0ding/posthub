import { Link, Route, Routes } from "react-router";
import { HomePage } from "../pages/HomePage";
import { ArticlesPage } from "../pages/ArticlesPage/ui";
import { Suspense } from "react";
import { Theme } from "./providers/ThemeProvider/ThemeContext";
import { useTheme } from "./providers/ThemeProvider/useTheme";

interface AppProps {
  classNames?: string;
}

export const App = ({ classNames }: AppProps) => {
  const { theme, toggleTheme } = useTheme();
 
  return (
    <div className={[`app`, `${theme}`, classNames].filter(Boolean).join(" ")}>
      App
      <header>
        <Link to={"/"}>{"Home"}</Link>
        <Link to={"/articles"}>{"Articles"}</Link>
        <button onClick={() => toggleTheme()}>toggleTheme</button>
      </header>
      <Suspense fallback={<div>{"Loading..."}</div>}>
        <Routes>
          <Route element={<HomePage />} path={"/"} />
          <Route element={<ArticlesPage />} path={"/articles"} />
        </Routes>
      </Suspense>
    </div>
  );
};
