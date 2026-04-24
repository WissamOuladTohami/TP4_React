import { Link } from 'react-router-dom';

/**
 * Renders a list of article titles.
 * Uses `Link` for client-side navigation (no full page reload).
 *
 * @param {{ id: number, titre: string }[]} articles
 */
function ArticleList({ articles }) {
  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li key={article.id} className="article-item">
          <Link to={`/article/${article.id}`} className="article-link">
            {article.titre}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default ArticleList;
