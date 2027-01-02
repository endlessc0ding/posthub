import { Link, LinkProps } from "react-router";
import s from "./AppLink.module.scss";
import { ReactNode } from "react";

export type AppLinkColorType = "primary" | "primaryInverted";

interface AppLinkProps extends LinkProps {
  children: ReactNode;
  colorType?: AppLinkColorType;
  classNames?: string;
}

export const AppLink = ({
  children,
  colorType = "primaryInverted",
  classNames,
  ...otherProps
}: AppLinkProps) => {
  return (
    <Link
      {...otherProps}
      className={[s.appLink, s[colorType], classNames]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Link>
  );
};
