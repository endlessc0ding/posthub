import s from "./ArticlesPage.module.scss";

interface ArticlesPageProps {
  classNames?: string;
}

const ArticlesPage = ({ classNames }: ArticlesPageProps) => {
  return (
    <div className={[s.articlesPage, classNames].filter(Boolean).join(" ")}>
      ArticlesPage
    </div>
  );
};
export default ArticlesPage;
