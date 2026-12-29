import { Counter } from "../../../widgets/Counter";
import s from "./HomePage.module.scss";

interface HomePageProps {
  classNames?: string;
}

const HomePage = ({ classNames }: HomePageProps) => {
  return (
    <div className={[s.homePage, classNames].filter(Boolean).join(" ")}>
      HomePage
      <Counter />
    </div>
  );
};

export default HomePage;
