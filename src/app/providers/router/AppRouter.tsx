import { Route, Routes } from "react-router";

import { HomePage } from "@/pages/HomePage";
import { ArticlesPage } from "@/pages/ArticlesPage";
import { Suspense } from "react";
import { routeConfig } from "@/shared/config/routeConfig/routeConfig";

export const AppRouter = () => {
  return (
    <Suspense fallback={<div>{"Loading..."}</div>}>
      <Routes>
        {routeConfig.map((route) => (
          <Route element={route.element} path={`${route.path}`} />
        ))}
      </Routes>
    </Suspense>
  );
};
