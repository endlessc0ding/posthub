import path from "node:path";
import { Configuration } from "webpack";
import { BuildEnv, BuildPaths } from "./config/build/build";
import { buildWebpackConfig } from "./config/build/buildWebpackConfig";

// mode= "development" | "production";

export default (env: BuildEnv): Configuration => {
  const mode = env.mode || "development";
  const isDev = mode === "development";
  const PORT = env.port || 3000;

  const buildPaths: BuildPaths = {
    entry: path.resolve(__dirname, "src", "index.tsx"),
    build: path.resolve(__dirname, "build"),
    html: path.resolve(__dirname, "public", "index.html"),
    favicon: path.resolve(__dirname, "public", "favicon.ico"),
    src: path.resolve(__dirname, "src"),
  };
  const config: Configuration = buildWebpackConfig({
    buildPaths,
    mode,
    isDev,
    port: PORT,
  });
  return config;
};
