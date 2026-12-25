import { Counter } from "../widgets/Counter";

interface AppProps {
  classNames?: string;
}

export const App = ({ classNames }: AppProps) => {
  return (
    <div className={[`app`, classNames].filter(Boolean).join(" ")}>
      App
      <Counter />
    </div>
  );
};
