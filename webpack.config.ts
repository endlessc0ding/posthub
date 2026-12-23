import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { ProgressPlugin } from "webpack";
import { Configuration } from "webpack";
import { BuildPaths } from "./config/build/build";
import { buildPlugins } from "./config/build/buildPlugins";
import { buildRules } from "./config/build/buildRules";
import { buildResolvers } from "./config/build/buildResolvers";
import { buildWebpackConfig } from "./config/build/buildWebpackConfig";

// type Mode = "development" | "production";
const mode = "development";

const buildPaths: BuildPaths = {
  entry: path.resolve(__dirname, "src", "index.ts"),
  build: path.resolve(__dirname, "build"),
  html: path.resolve(__dirname, "public", "index.html"),
  favicon: path.resolve(__dirname, "public", "favicon.ico"),
};
const config: Configuration = buildWebpackConfig({ buildPaths, mode });

export default config;
