import { useTheme } from "@/app/providers/ThemeProvider/useTheme";
import {
  routeConfig,
  routePaths,
} from "@/shared/config/routeConfig/routeConfig";
import { Link } from "react-router";
import s from "./Header.module.scss";
import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { ThemeSwitcher } from "@/shared/ui/ThemeSwitcher/ThemeSwitcher";

interface HeaderProps {
  classNames?: string;
}

export const Header = ({ classNames }: HeaderProps) => {
  const { toggleTheme } = useTheme();

  return (
    <header className={[s.header, classNames].filter(Boolean).join(" ")}>
      <AppLink to={routePaths.home}>{"Posthub"}</AppLink>

      <ThemeSwitcher onClick={() => toggleTheme()} />
        
      <nav>
        {routeConfig.map((route) => (
          <AppLink key={route.name + route.path} to={route.path}>
            {route.name}
          </AppLink>
        ))}
      </nav>
    </header>
  );
};
