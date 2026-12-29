import { Link, Route, Routes } from "react-router";
import { Counter } from "../widgets/Counter";
import { HomePage } from "../pages/HomePage";
import { ArticlesPage } from "../pages/ArticlesPage/ui";
import { Suspense } from "react";

interface AppProps {
  classNames?: string;
}

export const App = ({ classNames }: AppProps) => {
  return (
    <div className={[`app`, classNames].filter(Boolean).join(" ")}>
      App
      <header>
        <Link to={"/"}>Home</Link>
        <Link to={"/articles"}>Articles</Link>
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
