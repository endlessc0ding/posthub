 import { useTheme } from "./providers/ThemeProvider/useTheme";

import { AppRouter } from "./providers/router/AppRouter";

import { Header } from "@/widgets/Header";

interface AppProps {
  classNames?: string;
}

export const App = ({ classNames }: AppProps) => {
  const { theme } = useTheme();

  return (
    <div className={[`app`, `${theme}`, classNames].filter(Boolean).join(" ")}>
      <Header />
      <main>
        <AppRouter />
      </main>
    </div>
  );
};
