declare module "*.css";
declare module "*.scss";
declare module "*.module.scss" {
  const classes: { [key: string]: string };
  export default classes;
}

declare module "*.svg" {
  import React = require("react");
  export const SVG: React.FC<React.SVGProps<SVGSVGElement>>;
  export default SVG;
}
