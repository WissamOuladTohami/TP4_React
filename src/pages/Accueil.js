import ArticleList from '../components/ArticleList';

/**
 * Home page that lists all articles.
 *
 * @param {{ id: number, titre: string }[]} articles
 */
function Accueil({ articles }) {
  return (
    <div className="page accueil-page">
      <h2>Articles récents</h2>
      <ArticleList articles={articles} />
    </div>
  );
}

export default Accueil;
